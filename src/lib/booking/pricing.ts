/**
 * Pure pricing maths shared by the booking form (live totals) and the server (authoritative totals).
 * The deposit percentage always comes from Booking Settings in the CMS, never from code.
 */
export type TourKind = 'join-in' | 'budget'

export interface PriceInput {
  adults: number
  children: number
  adultUnit: number
  childUnit?: number
  singleRoom?: boolean
  singleSupplement?: number
  depositPercent: number
}

export interface PriceResult {
  travellers: number
  adultsTotal: number
  childrenTotal: number
  supplement: number
  total: number
  deposit: number
  balance: number
}

const r2 = (n: number) => Math.round(n * 100) / 100

export function calculatePrice(i: PriceInput): PriceResult {
  const adults = Math.max(0, Math.floor(i.adults))
  const children = Math.max(0, Math.floor(i.children))
  const adultsTotal = r2(adults * i.adultUnit)
  const childrenTotal = r2(children * (i.childUnit ?? i.adultUnit))
  const supplement = i.singleRoom ? r2(i.singleSupplement || 0) : 0
  const total = r2(adultsTotal + childrenTotal + supplement)
  const pct = Math.min(100, Math.max(0, i.depositPercent))
  const deposit = r2((total * pct) / 100)
  return { travellers: adults + children, adultsTotal, childrenTotal, supplement, total, deposit, balance: r2(total - deposit) }
}

/** Budget tours: price per person drops as group size grows (tier with the highest minTravellers that fits). */
export function budgetUnitPrice(base: number, groupPricing: { minTravellers?: number | null; pricePerPerson?: number | null }[] | undefined, travellers: number): number {
  const tiers = (groupPricing || [])
    .filter((t) => t.minTravellers && t.pricePerPerson && travellers >= t.minTravellers)
    .sort((a, b) => (b.minTravellers || 0) - (a.minTravellers || 0))
  return tiers[0]?.pricePerPerson ?? base
}
