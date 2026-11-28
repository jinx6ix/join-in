/**
 * Notification adapters — email (SMTP) and WhatsApp.
 *
 * Requires real credentials before production:
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM
 *   WHATSAPP_TOKEN, WHATSAPP_PHONE_ID (WhatsApp Business API)
 *
 * When credentials are absent, the adapter returns a "not configured"
 * result rather than fabricating a sent message (per the rule: never pretend
 * a message was sent when the provider has not confirmed delivery).
 */

import { transporter } from './mailer'

export interface EmailMessage {
  replyTo?: string
  to: string
  subject: string
  text?: string
  html?: string
}

export interface WhatsAppMessage {
  to: string // +254XXXXXXXXX
  body: string
}

export interface NotificationResult {
  success: boolean
  messageId?: string
  error?: string
}

/* ------------------------------------------------------------------ */
/* Email                                                              */
/* ------------------------------------------------------------------ */

export async function sendEmail(message: EmailMessage): Promise<NotificationResult> {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return {
      success: false,
      error: 'Email is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS.',
    }
  }

  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || 'noreply@joininsafaris.com',
      replyTo: message.replyTo,
      to: message.to,
      subject: message.subject,
      text: message.text,
      html: message.html,
    })
    return { success: true, messageId: info.messageId }
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Email send failed',
    }
  }
}

/* ------------------------------------------------------------------ */
/* WhatsApp                                                           */
/* ------------------------------------------------------------------ */

export async function sendWhatsApp(message: WhatsAppMessage): Promise<NotificationResult> {
  if (!process.env.WHATSAPP_TOKEN || !process.env.WHATSAPP_PHONE_ID) {
    return {
      success: false,
      error: 'WhatsApp is not configured. Set WHATSAPP_TOKEN, WHATSAPP_PHONE_ID.',
    }
  }

  try {
    const normalized = message.to.replace(/\s/g, '')
    const res = await fetch(
      `https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_ID}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: normalized,
          type: 'text',
          text: { body: message.body },
        }),
        cache: 'no-store',
      },
    )
    const data = await res.json()
    if (!res.ok) {
      return { success: false, error: data.error?.message || 'WhatsApp send failed' }
    }
    return {
      success: true,
      messageId: data.messages?.[0]?.id,
    }
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'WhatsApp send failed',
    }
  }
}

/* ------------------------------------------------------------------ */
/* Templates (use actual booking data only — no fabricated content)   */
/* ------------------------------------------------------------------ */

export function bookingReceivedEmail({
  to,
  bookingReference,
  tourTitle,
  departureDate,
  totalPrice,
  currency,
}: {
  to: string
  bookingReference: string
  tourTitle: string
  departureDate: string
  totalPrice: number
  currency: string
}): EmailMessage {
  return {
    to,
    subject: `Booking Received — ${bookingReference}`,
    text: `Thank you for booking with JaeTravel Expeditions. Your booking ${bookingReference} for "${tourTitle}" departing ${departureDate} has been received. Total: ${currency} ${totalPrice}. We will confirm once payment is verified.`,
    html: `<h2>Booking Received</h2><p>Thank you for booking with <strong>JaeTravel Expeditions</strong>.</p><p>Booking reference: <strong>${bookingReference}</strong></p><p>Tour: ${tourTitle}</p><p>Departure: ${departureDate}</p><p>Total: <strong>${currency} ${totalPrice}</strong></p><p>We will confirm your booking once payment is verified.</p>`,
  }
}

export function bookingConfirmedEmail({
  to,
  bookingReference,
  tourTitle,
  departureDate,
  voucherUrl,
}: {
  to: string
  bookingReference: string
  tourTitle: string
  departureDate: string
  voucherUrl: string
}): EmailMessage {
  return {
    to,
    subject: `Booking Confirmed — ${bookingReference}`,
    text: `Great news! Your booking ${bookingReference} for "${tourTitle}" departing ${departureDate} is now confirmed. View your voucher: ${voucherUrl}`,
    html: `<h2>Booking Confirmed</h2><p>Great news! Your booking is confirmed.</p><p>Booking reference: <strong>${bookingReference}</strong></p><p>Tour: ${tourTitle}</p><p>Departure: ${departureDate}</p><p><a href="${voucherUrl}">View and download your voucher</a></p>`,
  }
}

export function paymentReceivedEmail({
  to,
  bookingReference,
  amount,
  currency,
  method,
}: {
  to: string
  bookingReference: string
  amount: number
  currency: string
  method: string
}): EmailMessage {
  return {
    to,
    subject: `Payment Received — ${bookingReference}`,
    text: `We have received your payment of ${currency} ${amount} via ${method} for booking ${bookingReference}.`,
    html: `<h2>Payment Received</h2><p>Thank you. We have received your payment of <strong>${currency} ${amount}</strong> via <strong>${method}</strong> for booking <strong>${bookingReference}</strong>.</p>`,
  }
}

export function bookingCancelledEmail({
  to,
  bookingReference,
  tourTitle,
}: {
  to: string
  bookingReference: string
  tourTitle: string
}): EmailMessage {
  return {
    to,
    subject: `Booking Cancelled — ${bookingReference}`,
    text: `Your booking ${bookingReference} for "${tourTitle}" has been cancelled.`,
    html: `<h2>Booking Cancelled</h2><p>Your booking <strong>${bookingReference}</strong> for "${tourTitle}" has been cancelled.</p>`,
  }
}

export function tripReminderEmail({
  to,
  bookingReference,
  tourTitle,
  departureDate,
}: {
  to: string
  bookingReference: string
  tourTitle: string
  departureDate: string
}): EmailMessage {
  return {
    to,
    subject: `Upcoming Trip Reminder — ${bookingReference}`,
    text: `Reminder: your safari "${tourTitle}" (booking ${bookingReference}) departs on ${departureDate}.`,
    html: `<h2>Trip Reminder</h2><p>Reminder: your safari <strong>${tourTitle}</strong> (booking <strong>${bookingReference}</strong>) departs on <strong>${departureDate}</strong>.</p>`,
  }
}

/**
 * Send all notifications for a booking event. Returns results per channel.
 * Duplicates are prevented by the caller (booking/payment layer) before
 * invoking this — this function never sends twice for the same event.
 */
export async function notifyBookingEvent({
  event,
  to,
  templateData,
}: {
  event: 'booking-received' | 'payment-received' | 'booking-confirmed' | 'booking-cancelled' | 'trip-reminder'
  to: string
  templateData: Record<string, string | number>
}): Promise<{ email: NotificationResult; whatsapp: NotificationResult }> {
  let emailMsg: EmailMessage
  let waMsg: WhatsAppMessage

  switch (event) {
    case 'booking-received':
      emailMsg = bookingReceivedEmail({
        to,
        bookingReference: String(templateData.bookingReference),
        tourTitle: String(templateData.tourTitle),
        departureDate: String(templateData.departureDate),
        totalPrice: Number(templateData.totalPrice),
        currency: String(templateData.currency),
      })
      waMsg = {
        to,
        body: `JaeTravel Expeditions: Your booking ${templateData.bookingReference} for "${templateData.tourTitle}" has been received. We'll confirm once payment is verified.`,
      }
      break
    case 'payment-received':
      emailMsg = paymentReceivedEmail({
        to,
        bookingReference: String(templateData.bookingReference),
        amount: Number(templateData.amount),
        currency: String(templateData.currency),
        method: String(templateData.method),
      })
      waMsg = {
        to,
        body: `JaeTravel Expeditions: Payment of ${templateData.currency} ${templateData.amount} received for booking ${templateData.bookingReference}.`,
      }
      break
    case 'booking-confirmed':
      emailMsg = bookingConfirmedEmail({
        to,
        bookingReference: String(templateData.bookingReference),
        tourTitle: String(templateData.tourTitle),
        departureDate: String(templateData.departureDate),
        voucherUrl: String(templateData.voucherUrl),
      })
      waMsg = {
        to,
        body: `JaeTravel Expeditions: Your booking ${templateData.bookingReference} for "${templateData.tourTitle}" is confirmed! View voucher: ${templateData.voucherUrl}`,
      }
      break
    case 'booking-cancelled':
      emailMsg = bookingCancelledEmail({
        to,
        bookingReference: String(templateData.bookingReference),
        tourTitle: String(templateData.tourTitle),
      })
      waMsg = {
        to,
        body: `JaeTravel Expeditions: Your booking ${templateData.bookingReference} for "${templateData.tourTitle}" has been cancelled.`,
      }
      break
    case 'trip-reminder':
      emailMsg = tripReminderEmail({
        to,
        bookingReference: String(templateData.bookingReference),
        tourTitle: String(templateData.tourTitle),
        departureDate: String(templateData.departureDate),
      })
      waMsg = {
        to,
        body: `JaeTravel Expeditions: Reminder — your safari "${templateData.tourTitle}" (booking ${templateData.bookingReference}) departs on ${templateData.departureDate}.`,
      }
      break
  }

  const [email, whatsapp] = await Promise.all([sendEmail(emailMsg), sendWhatsApp(waMsg)])
  return { email, whatsapp }
}
