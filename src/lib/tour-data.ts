import { getPayloadServer } from '@/utilities/payloadServer'
import { keywordsOf } from '@/fields/seo'

export type TourKind = 'join-in' | 'budget'
export const COLLECTION: Record<TourKind, 'join-in-tours' | 'budget-tours'> = {
  'join-in': 'join-in-tours',
  budget: 'budget-tours',
}
export const BASE_PATH: Record<TourKind, string> = { 'join-in': '/join-tours', budget: '/budget-tours' }
export const BOOK_PATH: Record<TourKind, string> = {
  'join-in': '/booking/join-tour',
  budget: '/booking/budget-tour',
}
export const KIND_LABEL: Record<TourKind, string> = { 'join-in': 'Join Tour', budget: 'Budget Tour' }

export interface TourCardView {
  id: string
  kind: TourKind
  slug: string
  href: string
  title: string
  summary: string
  image: unknown
  days: number
  nights?: number
  price: number
  currency: string
  rating: number | null
  reviewCount: number
  destination?: string
  keywords: string[]
  updatedAt?: string
}

const pubWhere = (kind: TourKind): any =>
  kind === 'budget'
    ? { and: [{ published: { equals: true } }, { tourStatus: { not_equals: 'archived' } }] }
    : { and: [{ published: { equals: true } }] }

export async function getReviewStats(ids: string[]): Promise<Record<string, { rating: number; count: number }>> {
  if (!ids.length) return {}
  const payload = await getPayloadServer()
  const res = await payload.find({
    collection: 'reviews',
    where: { and: [{ published: { equals: true } }, { verified: { equals: true } }] },
    limit: 1000,
    pagination: false,
    depth: 0,
    overrideAccess: true,
  })
  const acc: Record<string, { sum: number; count: number }> = {}
  for (const r of res.docs as any[]) {
    const t = typeof r.tour === 'object' && r.tour ? r.tour.value : null
    const id = typeof t === 'object' && t ? t.id : t
    if (!id || !ids.includes(String(id))) continue
    acc[id] ||= { sum: 0, count: 0 }
    acc[id].sum += r.rating || 0
    acc[id].count += 1
  }
  return Object.fromEntries(
    Object.entries(acc).map(([k, v]) => [k, { rating: Math.round((v.sum / v.count) * 10) / 10, count: v.count }]),
  )
}

function toCard(doc: any, kind: TourKind, stats: Record<string, { rating: number; count: number }>): TourCardView {
  const dest = Array.isArray(doc.destinations) ? doc.destinations.find((d: any) => typeof d === 'object') : null
  const s = stats[doc.id]
  return {
    id: String(doc.id),
    kind,
    slug: doc.slug,
    href: `${BASE_PATH[kind]}/${doc.slug}`,
    title: doc.title,
    summary: doc.shortDescription || '',
    image: doc.featuredImage,
    days: doc.durationDays || 0,
    nights: doc.durationNights || undefined,
    price: doc.startingPrice || 0,
    currency: doc.currency || 'USD',
    rating: s ? s.rating : null,
    reviewCount: s ? s.count : 0,
    destination: dest?.name,
    keywords: keywordsOf(doc),
    updatedAt: doc.updatedAt,
  }
}

export async function getTourCards(opts: {
  kind: TourKind | 'both'
  limit?: number
  featuredFirst?: boolean
  destinationId?: string
  excludeId?: string
}): Promise<TourCardView[]> {
  const payload = await getPayloadServer()
  const kinds: TourKind[] = opts.kind === 'both' ? ['join-in', 'budget'] : [opts.kind]
  const out: TourCardView[] = []
  for (const kind of kinds) {
    const where: any = pubWhere(kind)
    if (opts.destinationId) where.and = [...where.and, { destinations: { in: [opts.destinationId] } }]
    const res = await payload.find({
      collection: COLLECTION[kind],
      where,
      limit: opts.limit ?? 50,
      depth: 2,
      sort: opts.featuredFirst ? ['-featured', '-updatedAt'] : '-updatedAt',
      overrideAccess: true,
    })
    const docs = (res.docs as any[]).filter((d) => String(d.id) !== opts.excludeId)
    const stats = await getReviewStats(docs.map((d) => String(d.id)))
    out.push(...docs.map((d) => toCard(d, kind, stats)))
  }
  return opts.kind === 'both' && opts.limit ? interleave(out, opts.limit) : out.slice(0, opts.limit || out.length)
}

/** Alternate join-in and budget so a mixed list shows both kinds. */
function interleave(list: TourCardView[], limit: number): TourCardView[] {
  const a = list.filter((t) => t.kind === 'join-in')
  const b = list.filter((t) => t.kind === 'budget')
  const res: TourCardView[] = []
  while (res.length < limit && (a.length || b.length)) {
    if (a.length) res.push(a.shift()!)
    if (res.length < limit && b.length) res.push(b.shift()!)
  }
  return res
}

export interface TourDetailData {
  kind: TourKind
  doc: any
  card: TourCardView
  departures: any[]
  reviews: any[]
  related: TourCardView[]
  destinations: any[]
}

export async function getTourDetail(kind: TourKind, slug: string): Promise<TourDetailData | null> {
  const payload = await getPayloadServer()
  const res = await payload.find({
    collection: COLLECTION[kind],
    where: { and: [{ slug: { equals: slug } }, pubWhere(kind)] },
    limit: 1,
    depth: 2,
    overrideAccess: true,
  })
  const doc: any = res.docs[0]
  if (!doc) return null
  const stats = await getReviewStats([String(doc.id)])
  const card = toCard(doc, kind, stats)

  const depRes = await payload.find({
    collection: 'departures',
    where: {
      and: [
        kind === 'join-in' ? { joinInTour: { equals: doc.id } } : { budgetTour: { equals: doc.id } },
        { departureDate: { greater_than_equal: new Date().toISOString() } },
        { departureStatus: { not_equals: 'cancelled' } },
        { departureStatus: { not_equals: 'draft' } },
      ],
    },
    sort: 'departureDate',
    limit: 24,
    depth: 0,
    overrideAccess: true,
  })
  const revRes = await payload.find({
    collection: 'reviews',
    where: { and: [{ published: { equals: true } }, { verified: { equals: true } }] },
    limit: 200,
    depth: 0,
    pagination: false,
    overrideAccess: true,
    sort: '-createdAt',
  })
  const reviews = (revRes.docs as any[]).filter((r) => {
    const t = r.tour?.value
    return (typeof t === 'object' && t ? t.id : t) === doc.id
  })
  const destinations = (doc.destinations || []).filter((d: any) => typeof d === 'object')
  const related = (
    await getTourCards({ kind, limit: 4, excludeId: String(doc.id), destinationId: destinations[0]?.id })
  ).slice(0, 3)
  const fallback = related.length
    ? related
    : (await getTourCards({ kind, limit: 4, excludeId: String(doc.id) })).slice(0, 3)
  return { kind, doc, card, departures: depRes.docs as any[], reviews, related: fallback, destinations }
}

export const seatsLeft = (d: any) => Math.max(0, (d.capacity || 0) - (d.confirmedSeats || 0) - (d.heldSeats || 0))

const items = (arr: any[] | undefined, key: string): string[] => (arr || []).map((x) => x?.[key]).filter(Boolean)

/** Join-in and budget collections name some fields differently. This gives pages one shape. */
export function normalizeTour(kind: TourKind, d: any) {
  const join = kind === 'join-in'
  return {
    includes: items(join ? d.includedServices : d.includedItems, 'item'),
    excludes: items(join ? d.excludedServices : d.excludedItems, 'item'),
    start: (join ? d.startingLocation : d.startingPoint) as string | undefined,
    end: (join ? d.endingLocation : d.endingPoint) as string | undefined,
    transport: (join ? d.transport : d.transportType) as string | undefined,
    accommodation: (join ? d.accommodation : d.accommodationType) as string | undefined,
    groupMin: (join ? d.groupMin : d.minTravellers) as number | undefined,
    groupMax: (join ? d.groupMax : d.maxTravellers) as number | undefined,
    extras: join ? [] : items(d.optionalExtras, 'extra'),
    parkFees: join ? undefined : (d.parkFees as string | undefined),
    meals: join ? undefined : (d.includedMeals as string | undefined),
    groupPricing: join ? [] : ((d.groupPricing || []) as { minTravellers: number; pricePerPerson: number }[]),
    seasonalPricing: join ? [] : ((d.seasonalPricing || []) as { season: string; pricePerPerson: number }[]),
    capacity: (join ? undefined : d.capacity) as number | undefined,
  }
}
