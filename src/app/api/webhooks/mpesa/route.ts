import { NextResponse } from 'next/server'

import { settlePayment } from '@/lib/booking/payments'
import { parseMpesaCallback } from '@/lib/payments/mpesa'

export const dynamic = 'force-dynamic'

/**
 * M-Pesa (Daraja) STK callback. The pending payment was stored with the CheckoutRequestID when the
 * push was sent, so the callback is matched to exactly one booking. Unknown IDs are ignored.
 */
export async function POST(req: Request) {
  const secret = process.env.MPESA_CALLBACK_SECRET
  if (secret && new URL(req.url).searchParams.get('token') !== secret) {
    return NextResponse.json({ ResultCode: 1, ResultDesc: 'Unauthorized' }, { status: 401 })
  }
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ResultCode: 1, ResultDesc: 'Invalid JSON' }, { status: 400 })
  }
  const cb = parseMpesaCallback(body)
  if (!cb) return NextResponse.json({ ResultCode: 0, ResultDesc: 'Ignored' })
  await settlePayment({ transactionId: cb.checkoutRequestId, success: cb.resultCode === 0, providerReference: cb.mpesaReceiptNumber, amountMajor: undefined })
  return NextResponse.json({ ResultCode: 0, ResultDesc: 'Accepted' })
}
