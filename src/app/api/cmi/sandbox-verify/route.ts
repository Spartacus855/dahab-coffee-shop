import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { computeCmiHash, verifyCmiCallbackHash } from '@/lib/cmi';

/**
 * Fake CMI Maroc 3D-Secure Bank Processor (Sandbox Testing Account)
 * Simulates real CMI bank responses including SHA-512 callback signature verification:
 * - Card ending in 0002 or OTP "000000" => ProcReturnCode "51" (Insufficient funds / Declined)
 * - Valid test card + 6-digit OTP => ProcReturnCode "00" (Approved + ACTION=POSTAUTH)
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { orderId, amount, cardNumber, cardHolder, otpCode } = body;

    if (!orderId || typeof amount !== 'number' || !cardNumber || !otpCode) {
      return NextResponse.json(
        { error: 'Données de paiement incomplètes.' },
        { status: 400 }
      );
    }

    const digits = String(cardNumber).replace(/\D/g, '');
    const cleanOtp = String(otpCode).trim();
    const last4 = digits.slice(-4) || '8421';
    const cardBrand = digits.startsWith('5')
      ? 'MASTERCARD'
      : digits.startsWith('6')
        ? 'CMI MAROC'
        : 'VISA CMI';

    const storeKey = process.env.CMI_STORE_KEY || 'DAHAB_FAKE_CMI_STORE_KEY_2026';
    const clientId = process.env.CMI_CLIENT_ID || '600008551';

    // Simulate declined card or invalid OTP
    const isDeclinedCard = digits.endsWith('0002') || cleanOtp === '000000';
    if (isDeclinedCard) {
      return NextResponse.json({
        approved: false,
        procReturnCode: '51',
        responseCode: 'Declined',
        messageFr: 'Transaction refusée par la banque (Code 51 — Solde insuffisant sur la carte de test).',
        messageAr: 'تم رفض العملية من طرف البنك (الرمز 51 — رصيد غير كافٍ في بطاقة الاختبار).',
        maskedCard: `•••• •••• •••• ${last4}`,
        cardBrand,
      });
    }

    if (cleanOtp.length < 4) {
      return NextResponse.json({
        approved: false,
        procReturnCode: '99',
        responseCode: 'InvalidOTP',
        messageFr: 'Code SMS 3D-Secure invalide. Utilisez par exemple 123456.',
        messageAr: 'رمز التحقق SMS غير صحيح. يمكنك استخدام 123456.',
        maskedCard: `•••• •••• •••• ${last4}`,
        cardBrand,
      });
    }

    // Build simulated signed CMI callback response and verify it with the real SHA-512 verifier
    const authCode = `AUTH${Math.floor(100000 + Math.random() * 900000)}`;
    const transId = `CMI-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

    const simulatedCallback: Record<string, string> = {
      clientid: clientId,
      oid: String(orderId),
      amount: amount.toFixed(2),
      currency: '504',
      ProcReturnCode: '00',
      Response: 'Approved',
      AuthCode: authCode,
      TransId: transId,
      mdStatus: '1', // Full 3D-Secure authentication succeeded
      BillToName: String(cardHolder || 'Client Démo Dahab'),
      MaskedPan: `•••• •••• •••• ${last4}`,
    };

    simulatedCallback.HASH = computeCmiHash(simulatedCallback, storeKey);
    const hashVerified = verifyCmiCallbackHash(simulatedCallback, storeKey);

    return NextResponse.json({
      approved: true,
      procReturnCode: '00',
      responseCode: 'Approved',
      cmiAction: 'ACTION=POSTAUTH',
      authCode,
      transId,
      merchantId: clientId,
      maskedCard: simulatedCallback.MaskedPan,
      cardBrand,
      hashVerified,
      signedHashPreview: simulatedCallback.HASH.slice(0, 36),
    });
  } catch {
    return NextResponse.json(
      { error: 'Erreur du simulateur bancaire CMI.' },
      { status: 500 }
    );
  }
}
