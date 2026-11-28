/**
 * Valid booking status transitions.
 * The browser can never set bookingStatus or paymentStatus directly;
 * transitions are enforced server-side only.
 */
export const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  Draft: ['Pending', 'Cancelled'],
  Pending: ['Held', 'Cancelled', 'Expired'],
  Held: ['Awaiting Payment', 'Cancelled', 'Expired'],
  'Awaiting Payment': ['Partially Paid', 'Confirmed', 'Cancelled', 'Expired'],
  'Partially Paid': ['Confirmed', 'Cancelled', 'Expired'],
  Confirmed: ['Cancelled', 'Refunded'],
  Cancelled: [],
  Expired: [],
  Refunded: [],
} as const

export type BookingStatus =
  | 'Draft'
  | 'Pending'
  | 'Held'
  | 'Awaiting Payment'
  | 'Partially Paid'
  | 'Confirmed'
  | 'Cancelled'
  | 'Expired'
  | 'Refunded'

export type PaymentStatus = 'unpaid' | 'partial' | 'paid' | 'refunded'

export function isValidTransition(from: BookingStatus, to: BookingStatus): boolean {
  return (ALLOWED_TRANSITIONS[from] || []).includes(to)
}
