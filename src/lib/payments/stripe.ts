import crypto from 'node:crypto'

/** Card payments through Stripe Checkout (hosted page: cards and wallets). Uses the REST API, no SDK. */
export const stripeEnabled = () => Boolean(process.env.STRIPE_SECRET_KEY)

export async function createCheckoutSession(p: {
  bookingId: string
  reference: string
  email: string
  amount: number
  currency: string
  productName: string
  successUrl: string
  cancelUrl: string
}): Promise<{ success: boolean; url?: string; sessionId?: string; error?: string }> {
  if (!stripeEnabled()) return { success: false, error: 'Card payments are not configured. Set STRIPE_SECRET_KEY.' }
  const body = new URLSearchParams({
    mode: 'payment',
    success_url: p.successUrl,
    cancel_url: p.cancelUrl,
    customer_email: p.email,
    client_reference_id: p.reference,
    'metadata[bookingId]': p.bookingId,
    'metadata[reference]': p.reference,
    'payment_intent_data[metadata][bookingId]': p.bookingId,
    'payment_intent_data[metadata][reference]': p.reference,
    expires_at: String(Math.floor(Date.now() / 1000) + 31 * 60),
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': p.currency.toLowerCase(),
    'line_items[0][price_data][unit_amount]': String(Math.round(p.amount * 100)),
    'line_items[0][price_data][product_data][name]': p.productName,
  })
  try {
    const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })
    const json: any = await res.json()
    if (!res.ok) return { success: false, error: json?.error?.message || 'Card checkout failed' }
    return { success: true, url: json.url, sessionId: json.id }
  } catch (e) {
    return { success: false, error: e instanceof Error ? e.message : 'Card checkout failed' }
  }
}

/** Verify Stripe's `Stripe-Signature` header (HMAC-SHA256 over `${t}.${rawBody}`), 5 minute tolerance. */
export function verifyStripeSignature(rawBody: string, header: string | null, secret = process.env.STRIPE_WEBHOOK_SECRET): boolean {
  if (!header || !secret) return false
  const parts = Object.fromEntries(header.split(',').map((kv) => kv.split('=') as [string, string]))
  const t = parts.t
  const sigs = header.split(',').filter((x) => x.startsWith('v1=')).map((x) => x.slice(3))
  if (!t || !sigs.length) return false
  if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return false
  const expected = crypto.createHmac('sha256', secret).update(`${t}.${rawBody}`).digest('hex')
  return sigs.some((s) => s.length === expected.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(expected)))
}
