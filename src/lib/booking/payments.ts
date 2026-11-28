import { releaseHold } from '@/lib/booking/inventory'
import { sendPaymentReceived } from '@/lib/notifications/booking-emails'
import { getPayloadServer } from '@/utilities/payloadServer'

const idOf = (v: any): string | undefined => (v && typeof v === 'object' ? String(v.id) : v ? String(v) : undefined)

export async function createPendingPayment(p: { bookingId: string; provider: 'mpesa' | 'card'; transactionId: string; amount: number; currency: string }) {
  const payload = await getPayloadServer()
  return payload.create({
    collection: 'payments',
    overrideAccess: true,
    data: {
      booking: p.bookingId,
      provider: p.provider,
      providerTransactionId: p.transactionId,
      amount: p.amount,
      currency: p.currency,
      paymentMethod: p.provider === 'mpesa' ? 'STK Push' : 'Card',
      status: 'pending',
    },
  })
}

/**
 * Settle a pending payment exactly once (idempotent). On success the seats move from held to confirmed,
 * the booking becomes Confirmed with a partial/paid payment status, and the customer + team are emailed.
 * `amountMajor` is the amount in the booking currency; it must cover the deposit, otherwise it is left partial.
 */
export async function settlePayment(p: { transactionId: string; success: boolean; providerReference?: string; amountMajor?: number }) {
  const payload = await getPayloadServer()
  const found = await payload.find({ collection: 'payments', where: { providerTransactionId: { equals: p.transactionId } }, limit: 1, depth: 0, overrideAccess: true })
  const payment: any = found.docs[0]
  if (!payment) return { ok: false as const, reason: 'unknown-transaction' }
  if (payment.status !== 'pending') return { ok: true as const, reason: 'already-processed' }

  const booking: any = await payload.findByID({ collection: 'bookings', id: idOf(payment.booking)!, depth: 2, overrideAccess: true })

  if (!p.success) {
    await payload.update({ collection: 'payments', id: payment.id, overrideAccess: true, data: { status: 'failed', providerReference: p.providerReference, paymentDate: new Date().toISOString() } })
    return { ok: true as const, reason: 'failed' }
  }

  const paid = p.amountMajor ?? payment.amount
  await payload.update({ collection: 'payments', id: payment.id, overrideAccess: true, data: { status: 'completed', amount: paid, providerReference: p.providerReference, paymentDate: new Date().toISOString(), verifiedTimestamp: new Date().toISOString() } })

  const amountPaid = Math.round(((booking.amountPaid || 0) + paid) * 100) / 100
  const fullyPaid = amountPaid + 0.01 >= (booking.totalPrice || 0)
  const depositMet = amountPaid + 0.01 >= (booking.depositDue || 0)

  if (booking.bookingStatus !== 'Confirmed' && depositMet) {
    const depId = idOf(booking.departure)
    if (depId) {
      const dep: any = await payload.findByID({ collection: 'departures', id: depId, depth: 0, overrideAccess: true })
      await payload.update({
        collection: 'departures',
        id: depId,
        overrideAccess: true,
        data: { heldSeats: Math.max(0, (dep.heldSeats || 0) - booking.travellerCount), confirmedSeats: (dep.confirmedSeats || 0) + booking.travellerCount },
      })
    }
  }
  await payload.update({
    collection: 'bookings',
    id: booking.id,
    overrideAccess: true,
    data: { amountPaid, paymentStatus: fullyPaid ? 'paid' : 'partial', bookingStatus: depositMet ? 'Confirmed' : 'Partially Paid' },
  })

  const customer: any = booking.customer && typeof booking.customer === 'object' ? booking.customer : {}
  const tour: any = booking.tour?.value && typeof booking.tour.value === 'object' ? booking.tour.value : {}
  await sendPaymentReceived({
    reference: booking.bookingReference,
    tourTitle: tour.title || 'your tour',
    customerName: `${customer.firstName || ''} ${customer.lastName || ''}`.trim() || 'Traveller',
    customerEmail: customer.email,
    amount: paid,
    currency: booking.currency || payment.currency,
    balance: Math.max(0, Math.round(((booking.totalPrice || 0) - amountPaid) * 100) / 100),
  }).catch(() => undefined)
  return { ok: true as const, reason: 'completed' }
}

/** Expire a pending card/M-Pesa attempt and free its seats. */
export async function expirePayment(transactionId: string) {
  const payload = await getPayloadServer()
  const found = await payload.find({ collection: 'payments', where: { providerTransactionId: { equals: transactionId } }, limit: 1, depth: 0, overrideAccess: true })
  const payment: any = found.docs[0]
  if (!payment || payment.status !== 'pending') return
  await payload.update({ collection: 'payments', id: payment.id, overrideAccess: true, data: { status: 'failed' } })
  const booking: any = await payload.findByID({ collection: 'bookings', id: idOf(payment.booking)!, depth: 0, overrideAccess: true })
  if (['Held', 'Awaiting Payment'].includes(booking.bookingStatus)) {
    await releaseHold({ bookingId: booking.id, departureId: idOf(booking.departure)!, travellerCount: booking.travellerCount })
  }
}

/** Free seats from holds that were never paid. Called before every seat check. */
export async function releaseExpiredHolds(departureId: string) {
  const payload = await getPayloadServer()
  const res = await payload.find({
    collection: 'bookings',
    where: { and: [{ departure: { equals: departureId } }, { bookingStatus: { in: ['Held', 'Awaiting Payment'] } }, { reservationExpiry: { less_than: new Date().toISOString() } }] },
    limit: 50,
    depth: 0,
    overrideAccess: true,
  })
  for (const b of res.docs as any[]) await releaseHold({ bookingId: b.id, departureId, travellerCount: b.travellerCount })
}
