import crypto from 'crypto';

/**
 * CMI Maroc (Centre Monétique Interbancaire) — Payment Gateway ver3 Helper
 *
 * Official CMI 3D-Secure integration specification:
 * - Hash algorithm: SHA-512 over alphabetically sorted (case-insensitive) parameter values
 *   joined by "|", with "|" and "\" escaped as "\|" and "\\", followed by the Store Key.
 * - Result is base64-encoded and sent in the `HASH` POST field to CMI gateway.
 */

export interface CmiOrderInput {
  orderId: string;
  amount: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  city: string;
  address: string;
  lang: 'fr' | 'ar';
  baseUrl: string;
}

export interface CmiPreparedPayload {
  mode: 'live' | 'sandbox';
  gatewayUrl: string;
  fields: Record<string, string>;
}

function escapeCmiValue(val: string): string {
  return val
    .trim()
    .replace(/\\/g, '\\\\')
    .replace(/\|/g, '\\|');
}

export function computeCmiHash(
  params: Record<string, string>,
  storeKey: string
): string {
  const sortedKeys = Object.keys(params)
    .filter((k) => {
      const lower = k.toLowerCase();
      return lower !== 'hash' && lower !== 'encoding';
    })
    .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));

  const plainParts = sortedKeys.map((k) => escapeCmiValue(params[k] ?? ''));
  plainParts.push(escapeCmiValue(storeKey));

  const hashInput = plainParts.join('|');
  return crypto.createHash('sha512').update(hashInput, 'utf8').digest('base64');
}

export function verifyCmiCallbackHash(
  callbackParams: Record<string, string>,
  storeKey: string
): boolean {
  const receivedHash = callbackParams.HASH || callbackParams.hash;
  if (!receivedHash) return false;
  const computed = computeCmiHash(callbackParams, storeKey);
  const a = Buffer.from(receivedHash, 'utf8');
  const b = Buffer.from(computed, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function prepareCmiPayment(input: CmiOrderInput): CmiPreparedPayload {
  const clientId = process.env.CMI_CLIENT_ID || '600008551';
  const storeKey = process.env.CMI_STORE_KEY || 'DAHAB_FAKE_CMI_STORE_KEY_2026';
  const isLive =
    process.env.CMI_MODE === 'live' &&
    Boolean(process.env.CMI_CLIENT_ID && process.env.CMI_STORE_KEY);
  const gatewayUrl =
    process.env.CMI_GATEWAY_URL || 'https://testpayment.cmi.co.ma/fim/est3Dgate';

  const rnd = crypto.randomBytes(8).toString('hex');
  const formattedAmount = input.amount.toFixed(2);

  const fields: Record<string, string> = {
    clientid: clientId,
    amount: formattedAmount,
    currency: '504', // ISO 4217 code for Moroccan Dirham (MAD)
    oid: input.orderId,
    okUrl: `${input.baseUrl}/?payment=success&oid=${encodeURIComponent(input.orderId)}`,
    failUrl: `${input.baseUrl}/?payment=failed&oid=${encodeURIComponent(input.orderId)}`,
    shopurl: input.baseUrl,
    callbackUrl: `${input.baseUrl}/api/cmi/callback`,
    trantype: 'PreAuth',
    storetype: '3D_PAY_HOSTING',
    hashAlgorithm: 'ver3',
    encoding: 'UTF-8',
    lang: input.lang,
    rnd,
    BillToName: input.customerName,
    email: input.customerEmail,
    tel: input.customerPhone,
    BillToCity: input.city,
    BillToStreet1: input.address,
    BillToCountry: 'MA',
    AutoRedirect: 'true',
  };

  fields.HASH = computeCmiHash(fields, storeKey);

  return {
    mode: isLive ? 'live' : 'sandbox',
    gatewayUrl,
    fields,
  };
}
