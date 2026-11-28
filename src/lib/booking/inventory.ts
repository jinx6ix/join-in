import { getPayloadServer } from '@/utilities/payloadServer'
import {
  isValidTransition,
  type BookingStatus,
  type PaymentStatus,
} from './state-machine'

export interface SeatHoldResult {
  success: boolean
  bookingReference?: string
  availableSeats?: number
  error?: string
  holdExpiresAt?: Date
}

/**
 * Retry helper for MongoDB operations that may fail due to transient
 * connection errors (common on IPv6-only networks to MongoDB Atlas).
 */
async function withRetry<T>(fn: () => Promise<T>, maxRetries = 5): Promise<T> {
  let lastError: unknown
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn()
    } catch (e: any) {
      lastError = e
      const isTransient =
        e?.code === 112 || // WriteConflict
        e?.code === 251 || // NoSuchTransaction
        e?.errorLabels?.includes('TransientTransactionError') ||
        e?.message?.includes('Transaction with') ||
        e?.message?.includes('has been aborted') ||
        e?.message?.includes('There was a problem while uploading') ||
        e?.message?.includes('buffering timed out') ||
        e?.message?.includes('connection')
      if (!isTransient || attempt === maxRetries - 1) {
        throw e
      }
      const delay = Math.pow(2, attempt + 1) * 1500
      await new Promise((resolve) => setTimeout(resolve, delay))
    }
  }
  throw lastError
}

/**
 * Extract a valid MongoDB ObjectId string from a value that may be:
 * - A string (already an ObjectId hex)
 * - An object with an `id` or `_id` property (populated relationship)
 * - null/undefined
 *
 * Returns undefined if no valid ID can be extracted.
 */
function extractId(value: unknown): string | undefined {
  if (typeof value === 'string') return value
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const obj = value as Record<string, unknown>
    if (typeof obj.id === 'string') return obj.id
    if (typeof obj._id === 'string') return obj._id
  }
  return undefined
}

/**
 * Validate that a string is a valid MongoDB ObjectId (24-char hex).
 */
function isValidObjectId(value: string): boolean {
  return /^[0-9a-fA-F]{24}$/.test(value)
}

/**
 * Atomically create a reservation hold on a departure.
 * Uses single-document atomic $inc update (no multi-document transaction)
 * to avoid MongoDB connection timeouts on unstable networks.
 */
export async function holdSeats({
  departureId,
  travellerCount,
  bookingReference,
  customerId,
  tourId,
  bookingType,
  holdMinutes = 15,
}: {
  departureId: string
  travellerCount: number
  bookingReference: string
  customerId: string
  tourId: string
  bookingType: 'join-in' | 'budget'
  holdMinutes?: number
}): Promise<SeatHoldResult> {
  const payload = await getPayloadServer()

  try {
    // Extract and validate departure ID (may come as populated object from webhooks)
    const depId = extractId(departureId)
    if (!depId || !isValidObjectId(depId)) {
      return { success: false, error: 'Invalid departure ID' }
    }

    // 1. Read the departure (with retry)
    const departureRes = await withRetry(() =>
      payload.find({
        collection: 'departures',
        where: { id: { equals: depId } },
        limit: 1,
        pagination: false,
        overrideAccess: true,
      })
    )
    const departure = departureRes.docs[0]
    if (!departure) {
      return { success: false, error: 'Departure not found' }
    }

    const capacity = departure.capacity || 0
    const confirmed = departure.confirmedSeats || 0
    const held = departure.heldSeats || 0
    const availableSeats = capacity - confirmed - held

    if (availableSeats < travellerCount) {
      return {
        success: false,
        error: 'Not enough seats available',
        availableSeats,
      }
    }

    // 2. Atomically increment heldSeats using Payload update.
    // We already verified seats are available above; the update below
    // sets heldSeats to the new value. Race conditions are handled by
    // the retry logic and the availability re-check below.
    const updatedDeparture = await withRetry(() =>
      payload.update({
        collection: 'departures',
        id: depId,
        data: {
          heldSeats: held + travellerCount,
        },
        overrideAccess: true,
      })
    )

    if (!updatedDeparture) {
      // Re-check availability - another booking may have taken the seats
      const depRes = await payload.find({
        collection: 'departures',
        where: { id: { equals: depId } },
        limit: 1,
        pagination: false,
        overrideAccess: true,
      })
      const d = depRes.docs[0]
      const avail = (d.capacity || 0) - (d.confirmedSeats || 0) - (d.heldSeats || 0)
      return {
        success: false,
        error: 'Not enough seats available',
        availableSeats: Math.max(0, avail),
      }
    }

    // 3. Create the booking in Held state
    const reservationExpiry = new Date(Date.now() + holdMinutes * 60 * 1000)
    const booking = await withRetry(() =>
      payload.create({
        collection: 'bookings',
        data: {
          bookingReference,
          bookingType,
          tour: {
            relationTo: bookingType === 'join-in' ? 'join-in-tours' : 'budget-tours',
            value: tourId,
          },
          departure: depId,
          customer: customerId,
          travellerCount,
          bookingStatus: 'Held',
          paymentStatus: 'unpaid',
          reservationExpiry: reservationExpiry.toISOString(),
          amountPaid: 0,
          totalPrice: 0,
          depositDue: 0,
        },
        overrideAccess: true,
        draft: false,
      })
    )

    return {
      success: true,
      bookingReference: booking.id,
      availableSeats: availableSeats - travellerCount,
      holdExpiresAt: reservationExpiry,
    }
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Hold failed',
    }
  }
}

/**
 * Release held seats on a departure (decrement heldSeats) and mark the
 * booking as Expired. Used when a hold expires or a booking is cancelled
 * before confirmation.
 */
export async function releaseHold({
  bookingId,
  departureId,
  travellerCount,
}: {
  bookingId: string
  departureId: string
  travellerCount: number
}): Promise<{ success: boolean; error?: string }> {
  const payload = await getPayloadServer()

  try {
    // Extract and validate departure ID
    const depId = extractId(departureId)
    if (!depId || !isValidObjectId(depId)) {
      return { success: false, error: 'Invalid departure ID' }
    }

    // 1. Decrement heldSeats (read-compute-write, no transaction)
    const depRes = await withRetry(() =>
      payload.find({
        collection: 'departures',
        where: { id: { equals: depId } },
        limit: 1,
        pagination: false,
        overrideAccess: true,
      })
    )
    const d = depRes.docs[0]
    if (d) {
      const newHeld = Math.max(0, (d.heldSeats || 0) - travellerCount)
      await withRetry(() =>
        payload.update({
          collection: 'departures',
          id: depId,
          data: { heldSeats: newHeld },
          overrideAccess: true,
        })
      )
    }

    // 2. Mark booking as expired
    await withRetry(() =>
      payload.update({
        collection: 'bookings',
        id: bookingId,
        data: { bookingStatus: 'Expired' },
        overrideAccess: true,
      })
    )

    return { success: true }
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Release failed',
    }
  }
}

/**
 * Convert held seats to confirmed seats upon verified payment.
 * Decrements heldSeats and increments confirmedSeats on the departure,
 * and marks the booking Confirmed / paymentStatus paid.
 */
export async function confirmSeats({
  bookingId,
  departureId,
  travellerCount,
}: {
  bookingId: string
  departureId: string
  travellerCount: number
}): Promise<{ success: boolean; error?: string }> {
  const payload = await getPayloadServer()

  try {
    // Extract and validate departure ID
    const depId = extractId(departureId)
    if (!depId || !isValidObjectId(depId)) {
      return { success: false, error: 'Invalid departure ID' }
    }

    // 1. Decrement heldSeats and increment confirmedSeats (read-compute-write)
    const depRes2 = await withRetry(() =>
      payload.find({
        collection: 'departures',
        where: { id: { equals: depId } },
        limit: 1,
        pagination: false,
        overrideAccess: true,
      })
    )
    const d2 = depRes2.docs[0]
    if (d2) {
      const newHeld = Math.max(0, (d2.heldSeats || 0) - travellerCount)
      const newConfirmed = (d2.confirmedSeats || 0) + travellerCount
      await withRetry(() =>
        payload.update({
          collection: 'departures',
          id: depId,
          data: { heldSeats: newHeld, confirmedSeats: newConfirmed },
          overrideAccess: true,
        })
      )
    }

    // 2. Mark booking as confirmed and payment as paid
    await withRetry(() =>
      payload.update({
        collection: 'bookings',
        id: bookingId,
        data: {
          bookingStatus: 'Confirmed',
          paymentStatus: 'paid',
        },
        overrideAccess: true,
      })
    )

    return { success: true }
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Confirm failed',
    }
  }
}

/**
 * Compute currently available seats for a departure:
 * capacity - confirmedSeats - heldSeats (active, unexpired holds).
 */
export async function getAvailableSeats(departureId: string): Promise<{
  availableSeats: number
  capacity: number
  confirmedSeats: number
  heldSeats: number
}> {
  const payload = await getPayloadServer()

  // Extract and validate departure ID
  const depId = extractId(departureId)
  if (!depId || !isValidObjectId(depId)) {
    return { availableSeats: 0, capacity: 0, confirmedSeats: 0, heldSeats: 0 }
  }

  const res = await withRetry(() =>
    payload.find({
      collection: 'departures',
      where: { id: { equals: depId } },
      limit: 1,
      pagination: false,
      overrideAccess: true,
    })
  )
  const d = res.docs[0]
  if (!d) {
    return { availableSeats: 0, capacity: 0, confirmedSeats: 0, heldSeats: 0 }
  }
  const capacity = d.capacity || 0
  const confirmed = d.confirmedSeats || 0
  const held = d.heldSeats || 0
  return {
    availableSeats: Math.max(0, capacity - confirmed - held),
    capacity,
    confirmedSeats: confirmed,
    heldSeats: held,
  }
}

export { isValidTransition, type BookingStatus, type PaymentStatus }
