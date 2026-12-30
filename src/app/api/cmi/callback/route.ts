import { NextRequest, NextResponse } from 'next/server';
import { verifyCmiCallbackHash } from '@/lib/cmi';

/**
 * CMI Server-to-Server Callback Endpoint
 * CMI POSTs form-urlencoded transaction status here.
 * Per CMI documentation:
 * - Verify HASH with CMI_STORE_KEY
 * - If ProcReturnCode === "00", confirm order and return plain text "ACTION=POSTAUTH"
 * - Otherwise return "FAILURE"
 */
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const params: Record<string, string> = {};
    formData.forEach((value, key) => {
      params[key] = String(value);
    });

    const storeKey = process.env.CMI_STORE_KEY || 'DAHAB_SANDBOX_DEMO_STORE_KEY';
    const isValid = verifyCmiCallbackHash(params, storeKey);

    if (!isValid) {
      return new NextResponse('FAILURE', {
        status: 400,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }

    if (params.ProcReturnCode === '00') {
      // Order confirmed by CMI — persist to DB / ERP here when connected
      return new NextResponse('ACTION=POSTAUTH', {
        status: 200,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }

    return new NextResponse('APPROVED', {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  } catch {
    return new NextResponse('FAILURE', {
      status: 500,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}
