import { NextResponse } from 'next/server'

import { budgetUnitPrice, calculatePrice } from '@/lib/booking/pricing'
import { generateBookingReference } from '@/lib/booking/reference'
import { sendBookingEnquiry } from '@/lib/notifications/booking-emails'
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
  if (!kind || !b.slug || adults === null || children === null) return bad('Please check the number of travellers.')
  if (name.length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || phone.replace(/\D/g, '').length < 7) return bad('Please enter your name, a valid email and a phone number.')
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
    const dep: any = await payload.findByID({ collection: 'departures', id: String(b.departureId), depth: 0, overrideAccess: true }).catch(() => null)
    const depTour = dep && (typeof dep.joinInTour === 'object' ? dep.joinInTour?.id : dep.joinInTour)
    if (!dep || depTour !== tour.id) return bad('That departure is not available for this tour.')
    if (new Date(dep.departureDate) < new Date()) return bad('That departure date has passed.')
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

  // ---- Customer + enquiry booking -------------------------------------------------------------
  const [first, ...rest] = name.split(/\s+/)
  const existing = await payload.find({ collection: 'customers', where: { email: { equals: email } }, limit: 1, depth: 0, overrideAccess: true })
  const customer: any = existing.docs[0]
    ? await payload.update({ collection: 'customers', id: existing.docs[0].id, overrideAccess: true, data: { phone, country: b.customer?.country || undefined } as any })
    : await payload.create({ collection: 'customers', overrideAccess: true, data: { firstName: first, lastName: rest.join(' ') || first, email, phone, country: b.customer?.country || undefined } as any })

  const reference = generateBookingReference()
  const extras = Array.isArray(b.extras) ? b.extras.map(String).slice(0, 12) : []
  const notes = [b.notes && String(b.notes).slice(0, 1000), extras.length && `Extras requested: ${extras.join(', ')}`, b.singleRoom && 'Single room requested', b.accessibility && `Accessibility needs: ${String(b.accessibility).slice(0, 300)}`].filter(Boolean).join('\n')
  await payload.create({
    collection: 'bookings',
    overrideAccess: true,
    data: {
      bookingReference: reference,
      bookingType: kind,
      tour: {
        relationTo: kind === 'join-in' ? 'join-in-tours' : 'budget-tours',
        value: tour.id,
      },
      departure: departureId,
      customer: customer.id,
      travellerCount: travellers,
      bookingStatus: 'Pending',
      paymentStatus: 'unpaid',
      totalPrice: price.total,
      depositDue: price.deposit,
      currency,
      bookingDate: new Date().toISOString(),
      specialRequests: notes || undefined,
      travellerInformation: [{ firstName: first, lastName: rest.join(' ') || first, email }],
    },
  })

  const origin = site.url
  const confirmUrl = `${origin}/booking/confirmation/${reference}`

  // ---- Send enquiry email (to customer + info@jaetravel.co.ke) -------------------------------
  await sendBookingEnquiry({
    reference,
    tourTitle: tour.title,
    kind,
    customerName: name,
    customerEmail: email,
    customerPhone: phone,
    date: travelDate.slice(0, 10),
    travellers,
    currency,
    total: price.total,
    deposit: price.deposit,
    balance: price.balance,
    method: 'enquiry',
    notes,
  }).catch(() => undefined)

  return NextResponse.json({ ok: true, reference, message: 'Enquiry received. We will confirm your booking shortly.', redirectUrl: confirmUrl })
}
