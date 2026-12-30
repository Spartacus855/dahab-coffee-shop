import { NextRequest, NextResponse } from 'next/server';
import { prepareCmiPayment } from '@/lib/cmi';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      orderId,
      amount,
      customerName,
      customerEmail,
      customerPhone,
      city,
      address,
      lang,
    } = body;

    if (!orderId || typeof amount !== 'number' || amount <= 0 || !customerName || !customerPhone) {
      return NextResponse.json(
        { error: 'Paramètres de commande invalides pour CMI.' },
        { status: 400 }
      );
    }

    const origin =
      process.env.NEXT_PUBLIC_SITE_URL ||
      req.headers.get('origin') ||
      'http://localhost:3000';

    const prepared = prepareCmiPayment({
      orderId: String(orderId),
      amount,
      customerName: String(customerName),
      customerEmail: String(customerEmail || 'client@dahabcoffee.ma'),
      customerPhone: String(customerPhone),
      city: String(city || 'Casablanca'),
      address: String(address || 'Retrait en store Dahab Coffee'),
      lang: lang === 'ar' ? 'ar' : 'fr',
      baseUrl: origin,
    });

    return NextResponse.json(prepared);
  } catch {
    return NextResponse.json(
      { error: 'Erreur lors de la préparation de la transaction CMI.' },
      { status: 500 }
    );
  }
}
