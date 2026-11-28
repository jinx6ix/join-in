import { NextResponse } from 'next/server'

import { holdSeats, releaseHold } from '@/lib/booking/inventory'
import { createPendingPayment, releaseExpiredHolds } from '@/lib/booking/payments'
import { budgetUnitPrice, calculatePrice } from '@/lib/booking/pricing'
import { generateBookingReference } from '@/lib/booking/reference'
import { sendBookingReceived } from '@/lib/notifications/booking-emails'
import { mpesaStkPush } from '@/lib/payments/mpesa'
import { createCheckoutSession, stripeEnabled } from '@/lib/payments/stripe'
import { getSite } from '@/lib/site'
import { BOOK_PATH, COLLECTION, seatsLeft, type TourKind } from '@/lib/tour-data'
import { getPayloadServer } from '@/utilities/payloadServer'

export const dynamic = 'force-dynamic'

const HITS = new Map<string, number[]>()
const limited = (ip: string) => {
  const now = Date.now()
  const hits = (HITS.get(ip) || []).filter((t) => now - t < 10 * 60_000)
  hits.push(now)
  HITS.set(ip, hits)
  return hits.length > 12
}

const bad = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status })
const int = (v: unknown, min: number, max: number) => {
  const n = Math.floor(Number(v))
  return Number.isFinite(n) && n >= min && n <= max ? n : null
}
const kesPhone = (raw: string) => {
  const d = raw.replace(/\D/g, '')
  if (d.startsWith('254') && d.length === 12) return `+${d}`
  if (/^0[17]\d{8}$/.test(d)) return `+254${d.slice(1)}`
  if (/^[17]\d{8}$/.test(d)) return `+254${d}`
  return null
}

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'anon'
  if (limited(ip)) return bad('Too many attempts. Please wait a few minutes and try again.', 429)

  let b: any
  try {
    b = await req.json()
  } catch {
    return bad('Invalid request')
  }
  if (b.website) return NextResponse.json({ ok: true, reference: 'OK' }) // honeypot

  const kind: TourKind | null = b.kind === 'join-in' || b.kind === 'budget' ? b.kind : null
  const adults = int(b.adults, 1, 20)
  const children = int(b.children ?? 0, 0, 20)
  const name = String(b.customer?.name || '').trim()
  const email = String(b.customer?.email || '').trim().toLowerCase()
  const phone = String(b.customer?.phone || '').trim()
  const method = ['card', 'mpesa', 'invoice'].includes(b.paymentMethod) ? (b.paymentMethod as 'card' | 'mpesa' | 'invoice') : null
  if (!kind || !b.slug || adults === null || children === null) return bad('Please check the number of travellers.')
  if (name.length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || phone.replace(/\D/g, '').length < 7) return bad('Please enter your name, a valid email and a phone number.')
  if (!method) return bad('Please choose a payment method.')
  if (b.acceptTerms !== true) return bad('Please accept the payment terms to continue.')
  const travellers = adults + children

  const [site, payload] = await Promise.all([getSite(), getPayloadServer()])
  const found = await payload.find({
    collection: COLLECTION[kind],
    where: kind === 'budget' ? { and: [{ slug: { equals: b.slug } }, { published: { equals: true } }, { tourStatus: { not_equals: 'archived' } }] } : { and: [{ slug: { equals: b.slug } }, { published: { equals: true } }] },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  const tour: any = found.docs[0]
  if (!tour) return bad('This tour is no longer available.', 404)

  // ---- Departure ------------------------------------------------------------------------------
  let departureId: string
  let travelDate: string
  let adultUnit: number
  if (kind === 'join-in') {
    if (!b.departureId) return bad('Please choose a departure date.')
    await releaseExpiredHolds(String(b.departureId))
    const dep: any = await payload.findByID({ collection: 'departures', id: String(b.departureId), depth: 0, overrideAccess: true }).catch(() => null)
    const depTour = dep && (typeof dep.joinInTour === 'object' ? dep.joinInTour?.id : dep.joinInTour)
    if (!dep || depTour !== tour.id) return bad('That departure is not available for this tour.')
    if (!['open', 'filling-fast', 'confirmed'].includes(dep.departureStatus) || new Date(dep.departureDate) < new Date()) return bad('That departure is closed. Please choose another date.')
    if (dep.bookingDeadline && new Date(dep.bookingDeadline) < new Date()) return bad('Booking for that departure has closed.')
    if (seatsLeft(dep) < travellers) return bad(`Only ${seatsLeft(dep)} seats are left on that date.`)
    departureId = dep.id
    travelDate = dep.departureDate
    adultUnit = dep.priceOverride ?? tour.startingPrice
  } else {
    const d = new Date(String(b.travelDate))
    const min = new Date(Date.now() + 3 * 864e5)
    if (Number.isNaN(d.getTime()) || d < min) return bad('Please choose a travel date at least 3 days from today.')
    if (tour.minTravellers && travellers < tour.minTravellers) return bad(`This tour needs at least ${tour.minTravellers} travellers.`)
    if (tour.maxTravellers && travellers > tour.maxTravellers) return bad(`This tour takes up to ${tour.maxTravellers} travellers.`)
    travelDate = d.toISOString()
    adultUnit = budgetUnitPrice(tour.pricePerPerson || tour.startingPrice, tour.groupPricing, travellers)
    // A budget tour runs as a private departure on the chosen date, sized to the group.
    const dep: any = await payload.create({ collection: 'departures', overrideAccess: true, data: { tourType: 'budget', budgetTour: tour.id, departureDate: travelDate, capacity: travellers, departureStatus: 'open' } as any })
    departureId = dep.id
  }

  const price = calculatePrice({
    adults,
    children,
    adultUnit,
    childUnit: kind === 'budget' && tour.childPricing ? tour.childPricing : undefined,
    singleRoom: Boolean(b.singleRoom),
    singleSupplement: tour.singleSupplement,
    depositPercent: site.depositPercent,
  })
  const currency = tour.currency || site.currency

  // ---- Customer + seat hold -------------------------------------------------------------------
  const [first, ...rest] = name.split(/\s+/)
  const existing = await payload.find({ collection: 'customers', where: { email: { equals: email } }, limit: 1, depth: 0, overrideAccess: true })
  const customer: any = existing.docs[0]
    ? await payload.update({ collection: 'customers', id: existing.docs[0].id, overrideAccess: true, data: { phone, country: b.customer?.country || undefined } as any })
    : await payload.create({ collection: 'customers', overrideAccess: true, data: { firstName: first, lastName: rest.join(' ') || first, email, phone, country: b.customer?.country || undefined } as any })

  const reference = generateBookingReference()
  const hold = await holdSeats({ departureId, travellerCount: travellers, bookingReference: reference, customerId: customer.id, tourId: tour.id, bookingType: kind, holdMinutes: 35 })
  if (!hold.success) return bad(hold.error || 'Those seats were just taken. Please choose another date.', 409)
  const bookingId = hold.bookingReference as string // holdSeats returns the booking document id

  const extras = Array.isArray(b.extras) ? b.extras.map(String).slice(0, 12) : []
  const notes = [b.notes && String(b.notes).slice(0, 1000), extras.length && `Extras requested: ${extras.join(', ')}`, b.singleRoom && 'Single room requested', b.accessibility && `Accessibility needs: ${String(b.accessibility).slice(0, 300)}`].filter(Boolean).join('\n')
  await payload.update({
    collection: 'bookings',
    id: bookingId,
    overrideAccess: true,
    data: {
      totalPrice: price.total,
      depositDue: price.deposit,
      currency,
      bookingStatus: 'Awaiting Payment',
      bookingDate: new Date().toISOString(),
      specialRequests: notes || undefined,
      travellerInformation: [{ firstName: first, lastName: rest.join(' ') || first, email }],
    } as any,
  })

  const origin = site.url
  const confirmUrl = `${origin}/booking/confirmation/${reference}`
  const fail = async (msg: string, status = 502) => {
    await releaseHold({ bookingId, departureId, travellerCount: travellers })
    return bad(msg, status)
  }

  // ---- Payment ---------------------------------------------------------------------------------
  const mail = () =>
    sendBookingReceived({ reference, tourTitle: tour.title, kind, customerName: name, customerEmail: email, customerPhone: phone, date: travelDate.slice(0, 10), travellers, currency, total: price.total, deposit: price.deposit, balance: price.balance, method: method === 'card' ? 'Card (online)' : method === 'mpesa' ? 'M-Pesa' : 'Payment link on request', notes }).catch(() => undefined)

  if (method === 'card') {
    if (!stripeEnabled()) return fail('Card payments are not available right now. Please choose another method or call us.', 503)
    const s = await createCheckoutSession({ bookingId, reference, email, amount: price.deposit, currency, productName: `${tour.title}: ${site.depositPercent}% deposit (${reference})`, successUrl: `${confirmUrl}?paid=1`, cancelUrl: `${origin}${BOOK_PATH[kind]}/${tour.slug}?cancelled=1` })
    if (!s.success || !s.url || !s.sessionId) return fail(s.error || 'Card checkout could not start.')
    await createPendingPayment({ bookingId, provider: 'card', transactionId: s.sessionId, amount: price.deposit, currency })
    await mail()
    return NextResponse.json({ ok: true, reference, redirectUrl: s.url })
  }

  if (method === 'mpesa') {
    const msisdn = kesPhone(String(b.mpesaPhone || phone))
    if (!msisdn) return fail('Enter a valid Kenyan M-Pesa number, for example 0712 345 678.', 400)
    let amountKes = price.deposit
    if (currency !== 'KES') {
      const rate = Number(process.env.MPESA_FX_RATE)
      if (!rate) return fail('M-Pesa is not available for this tour right now. Please pay by card.', 503)
      amountKes = price.deposit * rate
    }
    const stk = await mpesaStkPush({ phone: msisdn, amount: Math.ceil(amountKes), accountReference: reference, transactionDesc: `${tour.title} deposit`.slice(0, 20) })
    if (!stk.success || !stk.checkoutRequestId) return fail(stk.error || 'M-Pesa request failed.')
    await createPendingPayment({ bookingId, provider: 'mpesa', transactionId: stk.checkoutRequestId, amount: price.deposit, currency })
    await mail()
    return NextResponse.json({ ok: true, reference, message: stk.customerMessage || 'Check your phone and enter your M-Pesa PIN to pay the deposit.', redirectUrl: `${confirmUrl}?paid=pending` })
  }

  await mail()
  return NextResponse.json({ ok: true, reference, message: 'Booking received. We will email your payment link shortly.', redirectUrl: confirmUrl })
}
