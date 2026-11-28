'use server'

/**
 * Card payment adapter placeholder.
 *
 * Requires a configured card gateway (Stripe/PayPal) before production:
 *   CARD_GATEWAY=stripe|paypal|none
 *   CARD_PUBLIC_KEY=<gateway publishable key>
 *   CARD_SECRET_KEY=<gateway secret key, server-only>
 *
 * Never store card numbers or CVV. Use hosted checkout / tokenized components.
 * Payment is verified server-side via the gateway before confirming a booking.
 */

export interface CardPaymentRequest {
  amount: number
  currency: string
  bookingReference: string
  // token comes from the gateway's client-side tokenization (never raw card data)
  paymentToken: string
}

export interface CardPaymentResponse {
  success: boolean
  transactionId?: string
  error?: string
}

function hasCredentials(): boolean {
  return Boolean(process.env.CARD_SECRET_KEY) && process.env.CARD_GATEWAY !== 'none'
}

/**
 * Create/confirm a card payment server-side. The frontend must never submit
 * raw card numbers; it submits a gateway token obtained via the gateway's
 * client SDK (e.g. Stripe Elements).
 *
 * When no gateway is configured, returns a "not configured" result.
 */
export async function cardPayment(payload: CardPaymentRequest): Promise<CardPaymentResponse> {
  if (!hasCredentials()) {
    return {
      success: false,
      error: 'Card payments are not configured. Set CARD_GATEWAY and CARD_SECRET_KEY.',
    }
  }

  try {
    switch (process.env.CARD_GATEWAY) {
      case 'stripe': {
        // @stripe/stripe is not installed by default. Install it and implement
        // server-side PaymentIntent creation/confirmation here before enabling.
        return {
          success: false,
          error:
            'Stripe is selected but the @stripe/stripe package is not installed. Add it and implement the server-side flow.',
        }
      }
      case 'paypal': {
        // PayPal server-side verification placeholder (requires @paypal/paypal-server-sdk)
        return {
          success: false,
          error: 'PayPal integration requires the PayPal server SDK and configured credentials.',
        }
      }
      default:
        return {
          success: false,
          error: 'No card gateway configured.',
        }
    }
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Card payment failed',
    }
  }
}
