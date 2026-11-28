import { NextResponse } from 'next/server'

import { expirePayment, settlePayment } from '@/lib/booking/payments'
import { verifyStripeSignature } from '@/lib/payments/stripe'

export const dynamic = 'force-dynamic'

/** Stripe webhook. The signature is verified before anything is trusted. */
export async function POST(req: Request) {
  const raw = await req.text()
  if (!verifyStripeSignature(raw, req.headers.get('stripe-signature'))) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }
  let event: any
  try {
    event = JSON.parse(raw)
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }
  const obj = event?.data?.object
  if (event.type === 'checkout.session.completed' && obj?.id) {
    await settlePayment({
      transactionId: obj.id,
      success: obj.payment_status === 'paid',
      providerReference: typeof obj.payment_intent === 'string' ? obj.payment_intent : undefined,
      amountMajor: typeof obj.amount_total === 'number' ? obj.amount_total / 100 : undefined,
    })
  } else if (event.type === 'checkout.session.expired' && obj?.id) {
    await expirePayment(obj.id)
  }
  return NextResponse.json({ received: true })
}
