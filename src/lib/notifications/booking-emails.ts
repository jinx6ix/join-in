import { sendEmail } from '@/lib/notifications'
import { getSite } from '@/lib/site'
import { money } from '@/utilities/money'

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

interface Ctx {
  reference: string
  tourTitle: string
  kind: 'join-in' | 'budget'
  customerName: string
  customerEmail: string
  customerPhone?: string
  date?: string
  travellers: number
  currency: string
  total: number
  deposit: number
  balance: number
  method: string
  notes?: string
}

/** Booking received: confirmation to the customer, alert to the bookings inbox (join-in@ / info@). */
export async function sendBookingReceived(c: Ctx) {
  const site = await getSite()
  const rows = [
    ['Reference', c.reference],
    ['Tour', `${c.tourTitle} (${c.kind === 'join-in' ? 'join-in' : 'budget'} tour)`],
    ['Date', c.date || 'To be confirmed'],
    ['Travellers', String(c.travellers)],
    ['Total', money(c.total, c.currency)],
    [`Deposit (${site.depositPercent}%)`, money(c.deposit, c.currency)],
    ['Balance on arrival', money(c.balance, c.currency)],
    ['Payment method', c.method],
  ]
  const table = `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows.map(([k, v]) => `<tr><td style="border:1px solid #eadfd0"><b>${esc(k)}</b></td><td style="border:1px solid #eadfd0">${esc(v)}</td></tr>`).join('')}</table>`
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n')

  const customer = sendEmail({
    to: c.customerEmail,
    replyTo: site.email,
    subject: `Booking ${c.reference} received: ${c.tourTitle}`,
    text: `Hi ${c.customerName},\n\nThank you for booking with ${site.name}.\n\n${text}\n\nYou pay ${site.depositPercent}% now to secure your place and the balance when you arrive. Questions? Call ${site.phone} or reply to this email.`,
    html: `<p>Hi ${esc(c.customerName)},</p><p>Thank you for booking with <b>${esc(site.name)}</b>.</p>${table}<p>You pay ${site.depositPercent}% now to secure your place and the balance when you arrive.</p><p>Questions? Call <a href="${site.phoneHref}">${esc(site.phone)}</a> or reply to this email.</p>`,
  })
  const team = sendEmail({
    to: site.email,
    replyTo: c.customerEmail,
    subject: `New ${c.kind} booking ${c.reference}: ${c.tourTitle}`,
    text: `${text}\n\nCustomer: ${c.customerName} <${c.customerEmail}> ${c.customerPhone || ''}\nNotes: ${c.notes || '-'}`,
    html: `${table}<p><b>Customer:</b> ${esc(c.customerName)} &lt;${esc(c.customerEmail)}&gt; ${esc(c.customerPhone || '')}</p><p><b>Notes:</b> ${esc(c.notes || '-')}</p>`,
  })
  return Promise.allSettled([customer, team])
}

export async function sendPaymentReceived(c: { reference: string; tourTitle: string; customerName: string; customerEmail: string; amount: number; currency: string; balance: number }) {
  const site = await getSite()
  const body = `Hi ${c.customerName},\n\nWe received your payment of ${money(c.amount, c.currency)} for booking ${c.reference} (${c.tourTitle}). Your place is secured. The balance of ${money(c.balance, c.currency)} is paid on arrival.\n\n${site.name} · ${site.phone}`
  return Promise.allSettled([
    sendEmail({ to: c.customerEmail, replyTo: site.email, subject: `Payment received: booking ${c.reference}`, text: body, html: `<p>${esc(body).replace(/\n\n/g, '</p><p>')}</p>` }),
    sendEmail({ to: site.email, subject: `Payment received ${c.reference}: ${money(c.amount, c.currency)}`, text: `Booking ${c.reference} (${c.tourTitle}) received ${money(c.amount, c.currency)} from ${c.customerName}. Balance due on arrival: ${money(c.balance, c.currency)}.`, html: `<p>Booking <b>${esc(c.reference)}</b> received ${esc(money(c.amount, c.currency))} from ${esc(c.customerName)}. Balance on arrival: ${esc(money(c.balance, c.currency))}.</p>` }),
  ])
}

/** Booking enquiry: confirmation to the customer, alert to the bookings inbox (info@jaetravel.co.ke). No payment taken yet. */
export async function sendBookingEnquiry(c: Ctx) {
  const site = await getSite()
  const rows = [
    ['Reference', c.reference],
    ['Tour', `${c.tourTitle} (${c.kind === 'join-in' ? 'join-in' : 'budget'} tour)`],
    ['Date', c.date || 'To be confirmed'],
    ['Travellers', String(c.travellers)],
    ['Total price', money(c.total, c.currency)],
    ['Deposit (pay on arrival)', money(c.deposit, c.currency)],
    ['Balance (pay on arrival)', money(c.balance, c.currency)],
  ]
  const table = `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows.map(([k, v]) => `<tr><td style="border:1px solid #eadfd0"><b>${esc(k)}</b></td><td style="border:1px solid #eadfd0">${esc(v)}</td></tr>`).join('')}</table>`
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n')

  const customer = sendEmail({
    to: c.customerEmail,
    replyTo: site.email,
    subject: `Booking enquiry ${c.reference}: ${c.tourTitle}`,
    text: `Hi ${c.customerName},\n\nThank you for your enquiry with ${site.name}.\n\n${text}\n\nWe have received your enquiry and will confirm availability and departure dates shortly. You will pay the deposit and balance on arrival once your booking is confirmed.\n\nQuestions? Call ${site.phone} or reply to this email.`,
    html: `<p>Hi ${esc(c.customerName)},</p><p>Thank you for your enquiry with <b>${esc(site.name)}</b>.</p>${table}<p>We have received your enquiry and will confirm availability and departure dates shortly. You will pay the deposit and balance on arrival once your booking is confirmed.</p><p>Questions? Call <a href="${site.phoneHref}">${esc(site.phone)}</a> or reply to this email.</p>`,
  })
  const team = sendEmail({
    to: site.email,
    replyTo: c.customerEmail,
    subject: `New ${c.kind} enquiry ${c.reference}: ${c.tourTitle}`,
    text: `${text}\n\nCustomer: ${c.customerName} <${c.customerEmail}> ${c.customerPhone || ''}\nNotes: ${c.notes || '-'}`,
    html: `${table}<p><b>Customer:</b> ${esc(c.customerName)} &lt;${esc(c.customerEmail)}&gt; ${esc(c.customerPhone || '')}</p><p><b>Notes:</b> ${esc(c.notes || '-')}</p>`,
  })
  return Promise.allSettled([customer, team])
}
