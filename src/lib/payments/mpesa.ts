/**
 * Safaricom Daraja (M-Pesa) payment adapter.
 *
 * Requires real credentials before production:
 *   MPESA_ENVIRONMENT=sandbox|production
 *   MPESA_SHORTCODE=<paybill or till number>
 *   MPESA_PASSKEY=<Daraja passkey>
 *   MPESA_INITIATOR_NAME (for B2C, optional)
 *
 * Secrets are server-only; never exposed to the frontend.
 *
 * When credentials are absent, the adapter returns a "not configured"
 * result rather than fabricating a successful payment.
 */

export interface MpesaStkRequest {
  phone: string // +254XXXXXXXXX
  amount: number
  accountReference: string // booking reference
  transactionDesc: string
}

export interface MpesaStkResponse {
  success: boolean
  checkoutRequestId?: string
  customerMessage?: string
  error?: string
}

export interface MpesaCallback {
  checkoutRequestId: string
  resultCode: number // 0 = success
  resultDesc: string
  amount?: number
  mpesaReceiptNumber?: string
  phone?: string
  transactionDate?: string
}

const BASE_URL =
  process.env.MPESA_ENVIRONMENT === 'production'
    ? 'https://api.safaricom.co.ke'
    : 'https://sandbox.safaricom.co.ke'

function hasCredentials(): boolean {
  return Boolean(process.env.MPESA_SHORTCODE && process.env.MPESA_PASSKEY)
}

/**
 * Generate the Daraja STK Push password (Base64 of Shortcode + Passkey + Timestamp).
 */
function generatePassword(timestamp: string): string {
  const raw = `${process.env.MPESA_SHORTCODE}${process.env.MPESA_PASSKEY}${timestamp}`
  return Buffer.from(raw).toString('base64')
}

/**
 * Initiate an M-Pesa STK Push. Returns the checkoutRequestId for callback matching.
 * Does NOT confirm payment — confirmation happens via the callback webhook.
 */
export async function mpesaStkPush(payload: MpesaStkRequest): Promise<MpesaStkResponse> {
  if (!hasCredentials()) {
    return {
      success: false,
      error: 'M-Pesa is not configured. Set MPESA_SHORTCODE and MPESA_PASSKEY.',
    }
  }

  // Validate Kenyan phone format
  const phone = payload.phone.replace(/\s/g, '')
  const normalized = phone.startsWith('+254')
    ? phone
    : phone.startsWith('0')
      ? '+254' + phone.slice(1)
      : phone

  const timestamp = new Date()
    .toISOString()
    .replace(/[-:T.\dZ]+/g, '')
  const password = generatePassword(timestamp)

  const body = {
    BusinessShortCode: process.env.MPESA_SHORTCODE,
    Password: password,
    Timestamp: timestamp,
    TransactionType: 'CustomerPayBillOnline',
    Amount: Math.round(payload.amount),
    PartyA: normalized,
    PartyB: process.env.MPESA_SHORTCODE,
    PhoneNumber: normalized,
    CallBackURL: `${process.env.NEXT_PUBLIC_SERVER_URL}/api/webhooks/mpesa`,
    AccountReference: payload.accountReference,
    TransactionDesc: payload.transactionDesc || 'Safari booking payment',
  }

  try {
    // Obtain OAuth access token
    const auth = Buffer.from(
      `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`,
    ).toString('base64')
    const tokenRes = await fetch(`${BASE_URL}/oauth/v1/generate?grant_type=client_credentials`, {
      headers: { Authorization: `Basic ${auth}` },
      cache: 'no-store',
    })
    if (!tokenRes.ok) {
      return { success: false, error: 'Failed to obtain M-Pesa access token' }
    }
    const tokenData = (await tokenRes.json()) as { access_token?: string }
    const accessToken = tokenData.access_token
    if (!accessToken) {
      return { success: false, error: 'No M-Pesa access token returned' }
    }

    const stkRes = await fetch(`${BASE_URL}/mpesa/stkpush/v1/processrequest`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      cache: 'no-store',
    })
    const stkData = (await stkRes.json()) as {
      MerchantRequestID?: string
      CheckoutRequestID?: string
      ResponseCode?: string
      ResponseDescription?: string
      CustomerMessage?: string
    }

    if (stkRes.ok && stkData.ResponseCode === '0') {
      return {
        success: true,
        checkoutRequestId: stkData.CheckoutRequestID,
        customerMessage: stkData.CustomerMessage,
      }
    }
    return {
      success: false,
      error: stkData.ResponseDescription || 'STK Push rejected',
      customerMessage: stkData.CustomerMessage,
    }
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'STK Push failed',
    }
  }
}

/**
 * Validate an M-Pesa callback. Returns a normalized result the booking layer
 * can apply idempotently (via providerTransactionId = checkoutRequestId).
 */
export function parseMpesaCallback(body: unknown): MpesaCallback | null {
  try {
    const b = body as any
    const stkCallback = b?.Body?.stkCallback
    if (!stkCallback) return null
    return {
      checkoutRequestId: stkCallback.CheckoutRequestID,
      resultCode: Number(stkCallback.ResultCode),
      resultDesc: stkCallback.ResultDesc,
      ...extractMetadata(stkCallback.CallbackMetadata),
    }
  } catch {
    return null
  }
}

function extractMetadata(metadata: any): {
  amount?: number
  mpesaReceiptNumber?: string
  phone?: string
  transactionDate?: string
} {
  const out: {
    amount?: number
    mpesaReceiptNumber?: string
    phone?: string
    transactionDate?: string
  } = {}
  const items = metadata?.Item || []
  for (const item of items) {
    const name = item.Name
    const value = item.Value
    if (name === 'Amount') out.amount = Number(value)
    else if (name === 'MpesaReceiptNumber') out.mpesaReceiptNumber = String(value)
    else if (name === 'PhoneNumber') out.phone = String(value)
    else if (name === 'TransactionDate') out.transactionDate = String(value)
  }
  return out
}
