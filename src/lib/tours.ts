'use server'

import { getPayloadServer } from '@/utilities/payloadServer'
import type { Where } from 'payload'

export interface TourFilters {
  destination?: string
  departureDate?: string // ISO date string
  duration?: string // e.g. '1-3', '4-7', '8+'
  minPrice?: number
  maxPrice?: number
  accommodation?: string
  availability?: 'available' | 'sold-out'
  sort?: 'price-asc' | 'price-desc' | 'duration-asc' | 'duration-desc' | 'departure-asc' | 'featured'
  page?: number
  limit?: number
  tourType?: 'join-in' | 'budget'
}

export interface TourDepartureOption {
  id: string
  departureDate: string
  returnDate?: string
  availableSeats: number
  capacity: number
  departureStatus: string
  priceOverride?: number
  bookingDeadline?: string
}

export interface TourCardData {
  id: string
  slug: string
  title: string
  shortDescription: string
  featuredImageUrl?: string
  durationDays: number
  durationNights?: number
  startingPrice: number
  currency: string
  destination?: { name?: string; slug?: string } | null
  accommodation?: string
  groupMax?: number
  departures: TourDepartureOption[]
  availableSeats: number
  capacity: number
  departureStatus: string
  _collection: 'join-in-tours' | 'budget-tours'
}

const DEFAULT_LIMIT = 12

function imageUrl(field: unknown): string | undefined {
  if (!field || typeof field !== 'object') return undefined
  const f = field as { url?: string; filename?: string; id?: string }
  if (f.url) return f.url
  if (f.id) return `/api/media/file/${f.id}`
  return undefined
}

function parseDurationRange(value: string): { min?: number; max?: number } {
  if (value === '8+') return { min: 8 }
  const parts = value.split('-').map((p) => Number(p))
  if (parts.length === 2) return { min: parts[0], max: parts[1] }
  return {}
}

function isDepartureAvailable(d: TourDepartureOption, now: Date): boolean {
  if (d.departureStatus === 'sold-out') return false
  if (d.availableSeats <= 0) return false
  const depDate = d.departureDate ? new Date(d.departureDate) : null
  if (depDate && depDate < now) return false
  return true
}

export async function getTours(filters: TourFilters = {}): Promise<{
  tours: TourCardData[]
  total: number
  page: number
  totalPages: number
}> {
  const {
    destination,
    departureDate,
    duration,
    minPrice,
    maxPrice,
    accommodation,
    availability,
    sort = 'featured',
    page = 1,
    limit = DEFAULT_LIMIT,
    tourType,
  } = filters

  const payload = await getPayloadServer()
  const now = new Date()

  const collection = tourType === 'budget' ? 'budget-tours' : 'join-in-tours'

  // Build where clause for published tours
  const where: Where = {
    published: { equals: true },
  }

  if (destination) {
    where.destinations = { equals: destination }
  }

  const toursRes = await payload.find({
    collection,
    where,
    depth: 1,
    limit: 1000, // fetch all matching, paginate after availability computation
    pagination: false,
    sort: '-createdAt',
  })

  // Collect tour ids to fetch departures
  const tourIds = toursRes.docs.map((d) => d.id)

  // Fetch departures linked to these tours
  const departuresRes = await payload.find({
    collection: 'departures',
    where: {
      or: [
        { joinInTour: { in: tourIds } },
        { budgetTour: { in: tourIds } },
      ],
    },
    depth: 0,
    limit: 1000,
    pagination: false,
    sort: 'departureDate',
  })

  // Index departures by tour id
  const departuresByTour: Record<string, typeof departuresRes.docs> = {}
  for (const dep of departuresRes.docs) {
    const key = dep.joinInTour ? (dep.joinInTour as string) : (dep.budgetTour as string)
    if (!key) continue
    if (!departuresByTour[key]) departuresByTour[key] = []
    departuresByTour[key].push(dep)
  }

  // Build tour cards with availability
  const cards: TourCardData[] = []
  for (const doc of toursRes.docs) {
    const rawDepartures = departuresByTour[doc.id] || []
    const departureOptions: TourDepartureOption[] = rawDepartures.map((d) => {
      const availableSeats = Math.max(0, (d.capacity || 0) - (d.confirmedSeats || 0) - (d.heldSeats || 0))
      return {
        id: d.id,
        departureDate: d.departureDate ? new Date(d.departureDate).toISOString() : '',
        returnDate: d.returnDate ? new Date(d.returnDate).toISOString() : undefined,
        availableSeats,
        capacity: d.capacity || 0,
        departureStatus: d.departureStatus || 'draft',
        priceOverride: d.priceOverride ?? undefined,
        bookingDeadline: d.bookingDeadline ? new Date(d.bookingDeadline).toISOString() : undefined,
      }
    })

    const availableSeats = departureOptions.reduce((sum, d) => sum + (isDepartureAvailable(d, now) ? d.availableSeats : 0), 0)
    const capacity = departureOptions.reduce((sum, d) => sum + d.capacity, 0)
    const nextDeparture = rawDepartures
      .filter((d) => d.departureDate && new Date(d.departureDate) >= now)
      .sort((a, b) => new Date(a.departureDate).getTime() - new Date(b.departureDate).getTime())[0]
    const departureStatus = nextDeparture?.departureStatus || 'draft'

    const price = typeof doc.startingPrice === 'number' ? doc.startingPrice : 0

    // Price range filter (use min departure price override or starting price)
    const minDeparturePrice = Math.min(
      ...departureOptions.map((d) => (d.priceOverride != null ? d.priceOverride : price)),
      price,
    )

    cards.push({
      id: doc.id,
      slug: doc.slug,
      title: doc.title,
      shortDescription: doc.shortDescription || '',
      featuredImageUrl: imageUrl(doc.featuredImage),
      durationDays: doc.durationDays || 0,
      durationNights: doc.durationNights ?? undefined,
      startingPrice: price,
      currency: doc.currency || 'USD',
      destination: Array.isArray(doc.destinations) && doc.destinations[0]
        ? (doc.destinations[0] as { name?: string; slug?: string })
        : (doc.destinations as { name?: string; slug?: string } | null),
      accommodation: (doc as { accommodation?: string; accommodationType?: string }).accommodation
        ?? (doc as { accommodation?: string; accommodationType?: string }).accommodationType,
      groupMax: (doc as { groupMax?: number; maxTravellers?: number }).groupMax
        ?? (doc as { groupMax?: number; maxTravellers?: number }).maxTravellers,
      departures: departureOptions,
      availableSeats,
      capacity,
      departureStatus,
      _collection: collection as 'join-in-tours' | 'budget-tours',
    })
  }

  // Apply filters in memory (availability-dependent filters)
  let filtered = cards

  if (departureDate) {
    const target = new Date(departureDate)
    target.setHours(0, 0, 0, 0)
    filtered = filtered.filter((t) =>
      t.departures.some((d) => {
        const dd = d.departureDate ? new Date(d.departureDate) : null
        return dd && dd.getTime() === target.getTime() && isDepartureAvailable(d, now)
      }),
    )
  }

  if (duration) {
    const range = parseDurationRange(duration)
    filtered = filtered.filter((t) => {
      const days = t.durationDays
      if (range.min != null && days < range.min) return false
      if (range.max != null && days > range.max) return false
      return true
    })
  }

  if (minPrice != null) {
    filtered = filtered.filter((t) => t.startingPrice >= minPrice)
  }
  if (maxPrice != null) {
    filtered = filtered.filter((t) => {
      const minDep = Math.min(
        ...t.departures.map((d) => (d.priceOverride != null ? d.priceOverride : t.startingPrice)),
        t.startingPrice,
      )
      return minDep <= maxPrice
    })
  }

  if (accommodation) {
    filtered = filtered.filter((t) =>
      (t.accommodation || '').toLowerCase().includes(accommodation.toLowerCase()),
    )
  }

  if (availability === 'available') {
    filtered = filtered.filter((t) => t.availableSeats > 0 && t.departureStatus !== 'sold-out')
  }
  if (availability === 'sold-out') {
    filtered = filtered.filter((t) => t.availableSeats <= 0 || t.departureStatus === 'sold-out')
  }

  // Sort
  if (sort === 'price-asc') {
    filtered.sort((a, b) => a.startingPrice - b.startingPrice)
  } else if (sort === 'price-desc') {
    filtered.sort((a, b) => b.startingPrice - a.startingPrice)
  } else if (sort === 'duration-asc') {
    filtered.sort((a, b) => a.durationDays - b.durationDays)
  } else if (sort === 'duration-desc') {
    filtered.sort((a, b) => b.durationDays - a.durationDays)
  } else if (sort === 'departure-asc') {
    filtered.sort((a, b) => {
      const aa = a.departures
        .filter((d) => d.departureDate && new Date(d.departureDate) >= now)
        .sort((x, y) => new Date(x.departureDate).getTime() - new Date(y.departureDate).getTime())[0]
      const bb = b.departures
        .filter((d) => d.departureDate && new Date(d.departureDate) >= now)
        .sort((x, y) => new Date(x.departureDate).getTime() - new Date(y.departureDate).getTime())[0]
      if (!aa && !bb) return 0
      if (!aa) return 1
      if (!bb) return -1
      return new Date(aa.departureDate).getTime() - new Date(bb.departureDate).getTime()
    })
  } else {
    // featured: already sorted by -createdAt
  }

  const total = filtered.length
  const totalPages = Math.ceil(total / limit)
  const start = (page - 1) * limit
  const tours = filtered.slice(start, start + limit)

  return { tours, total, page, totalPages }
}

export async function getTourBySlug(
  slug: string,
  tourType: 'join-in' | 'budget',
): Promise<TourCardData | null> {
  const payload = await getPayloadServer()
  const collection = tourType === 'budget' ? 'budget-tours' : 'join-in-tours'

  const res = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    depth: 2,
    limit: 1,
    pagination: false,
  })
  const doc = res.docs[0] ?? null

  if (!doc) return null

  const tourIds = [doc.id]
  const departuresRes = await payload.find({
    collection: 'departures',
    where: {
      or: [
        { joinInTour: { in: tourIds } },
        { budgetTour: { in: tourIds } },
      ],
    },
    depth: 0,
    limit: 1000,
    pagination: false,
    sort: 'departureDate',
  })

  const now = new Date()
  const departureOptions: TourDepartureOption[] = departuresRes.docs.map((d) => {
    const availableSeats = Math.max(0, (d.capacity || 0) - (d.confirmedSeats || 0) - (d.heldSeats || 0))
    return {
      id: d.id,
      departureDate: d.departureDate ? new Date(d.departureDate).toISOString() : '',
      returnDate: d.returnDate ? new Date(d.returnDate).toISOString() : undefined,
      availableSeats,
      capacity: d.capacity || 0,
      departureStatus: d.departureStatus || 'draft',
      priceOverride: d.priceOverride ?? undefined,
      bookingDeadline: d.bookingDeadline ? new Date(d.bookingDeadline).toISOString() : undefined,
    }
  })

  const availableSeats = departureOptions.reduce(
    (sum, d) => sum + (isDepartureAvailable(d, now) ? d.availableSeats : 0),
    0,
  )
  const capacity = departureOptions.reduce((sum, d) => sum + d.capacity, 0)
  const price = typeof doc.startingPrice === 'number' ? doc.startingPrice : 0

  return {
    id: doc.id,
    slug: doc.slug,
    title: doc.title,
    shortDescription: doc.shortDescription || '',
    featuredImageUrl: imageUrl(doc.featuredImage),
    durationDays: doc.durationDays || 0,
    durationNights: doc.durationNights ?? undefined,
    startingPrice: price,
    currency: doc.currency || 'USD',
    destination: Array.isArray(doc.destinations) && doc.destinations[0]
      ? (doc.destinations[0] as { name?: string; slug?: string })
      : (doc.destinations as { name?: string; slug?: string } | null),
    accommodation: (doc as { accommodation?: string; accommodationType?: string }).accommodation
      ?? (doc as { accommodation?: string; accommodationType?: string }).accommodationType,
    groupMax: (doc as { groupMax?: number; maxTravellers?: number }).groupMax
      ?? (doc as { groupMax?: number; maxTravellers?: number }).maxTravellers,
    departures: departureOptions,
    availableSeats,
    capacity,
    departureStatus: departureOptions.length
      ? departureOptions[0].departureStatus
      : 'draft',
    _collection: collection as 'join-in-tours' | 'budget-tours',
  }
}

export async function getDestinations() {
  const payload = await getPayloadServer()
  const res = await payload.find({
    collection: 'destinations',
    depth: 1,
    limit: 1000,
    pagination: false,
    sort: 'name',
  })
  return res.docs.map((d) => ({
    id: d.id,
    name: d.name,
    slug: d.slug,
    country: d.country,
    region: d.region,
    featuredImageUrl: imageUrl(d.featuredImage),
  }))
}

export async function getDestinationBySlug(slug: string) {
  const payload = await getPayloadServer()
  const res = await payload.find({
    collection: 'destinations',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    pagination: false,
  })
  const d = res.docs[0]
  if (!d) return null
  return {
    id: d.id,
    name: d.name,
    slug: d.slug,
    country: d.country,
    region: d.region,
    description: d.description,
    featuredImageUrl: imageUrl(d.featuredImage),
    bestTravelPeriod: d.bestTravelPeriod,
    attractions: d.attractions,
  }
}

export async function getDepartures() {
  const payload = await getPayloadServer()
  const res = await payload.find({
    collection: 'departures',
    depth: 1,
    limit: 1000,
    pagination: false,
    sort: 'departureDate',
  })
  const now = new Date()
  return res.docs.map((d) => {
    const availableSeats = Math.max(0, (d.capacity || 0) - (d.confirmedSeats || 0) - (d.heldSeats || 0))
    const isAvailable = availableSeats > 0 && d.departureStatus !== 'sold-out'
    const tour = (d.joinInTour || d.budgetTour) as { title?: string; slug?: string } | null
    return {
      id: d.id,
      departureDate: d.departureDate ? new Date(d.departureDate).toISOString() : '',
      returnDate: d.returnDate ? new Date(d.returnDate).toISOString() : undefined,
      availableSeats,
      capacity: d.capacity || 0,
      departureStatus: d.departureStatus || 'draft',
      isAvailable,
      tourTitle: tour?.title,
      tourSlug: tour?.slug,
      tourType: d.tourType,
      priceOverride: d.priceOverride ?? undefined,
    }
  })
}
