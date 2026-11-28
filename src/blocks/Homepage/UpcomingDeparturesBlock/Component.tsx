import Link from 'next/link'
import React from 'react'
import { ArrowRight } from 'lucide-react'

import { StructuredData } from '@/components/seo/StructuredData'
import { eventSchema } from '@/lib/seo/schema-enhanced'
import { getSite } from '@/lib/site'
import { BASE_PATH, seatsLeft } from '@/lib/tour-data'
import { formatDate, money } from '@/utilities/money'
import { getPayloadServer } from '@/utilities/payloadServer'

import { Shell } from '../shared'

export const UpcomingDeparturesBlock: React.FC<any> = async ({ heading, introduction, departureLimit = 6, tourType = 'join-in', ctaLabel, ctaUrl, published }) => {
  if (published === false) return null
  const [site, payload] = await Promise.all([getSite(), getPayloadServer()])
  const and: any[] = [
    { departureDate: { greater_than_equal: new Date().toISOString() } },
    { departureStatus: { in: ['open', 'filling-fast', 'confirmed', 'sold-out'] } },
  ]
  if (tourType !== 'both') and.push({ tourType: { equals: tourType } })
  const res = await payload.find({ collection: 'departures', where: { and }, sort: 'departureDate', limit: departureLimit, depth: 2, overrideAccess: true })
  const rows = (res.docs as any[])
    .map((d) => {
      const tour = d.tourType === 'budget' ? d.budgetTour : d.joinInTour
      if (!tour || typeof tour !== 'object') return null
      return { d, tour, kind: d.tourType as 'join-in' | 'budget' }
    })
    .filter(Boolean) as { d: any; tour: any; kind: 'join-in' | 'budget' }[]
  if (!rows.length) return null

  const events = rows.map(({ d, tour, kind }) =>
    eventSchema(site, {
      id: String(d.id),
      tourName: tour.title,
      tourPath: `${BASE_PATH[kind]}/${tour.slug}`,
      start: d.departureDate,
      end: d.returnDate,
      location: tour.startingLocation || tour.startingPoint,
      description: tour.shortDescription || tour.title,
      image: tour.featuredImage?.url,
      price: d.priceOverride ?? tour.startingPrice ?? 0,
      currency: tour.currency || 'USD',
      soldOut: d.departureStatus === 'sold-out' || seatsLeft(d) <= 0,
    }),
  )

  return (
    <Shell id="departures" heading={heading} intro={introduction} tone="soft">
      <StructuredData schemas={events} />
      <ul className="grid list-none gap-3 p-0 md:grid-cols-2">
        {rows.map(({ d, tour, kind }) => {
          const left = seatsLeft(d)
          return (
            <li key={d.id} className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4">
              <div>
                <p className="text-sm font-semibold text-join-orange-dark">
                  <time dateTime={String(d.departureDate).slice(0, 10)}>{formatDate(d.departureDate)}</time>
                </p>
                <h3 className="font-heading text-base font-bold text-join-ink">
                  <Link href={`${BASE_PATH[kind]}/${tour.slug}`} className="hover:underline">{tour.title}</Link>
                </h3>
                <p className="text-sm text-join-mute">{left > 0 ? `${left} seats left` : 'Fully booked'} · From {money(d.priceOverride ?? tour.startingPrice ?? 0, tour.currency)}</p>
              </div>
              <ArrowRight aria-hidden="true" className="h-5 w-5 text-join-orange-dark" />
            </li>
          )
        })}
      </ul>
      {ctaLabel && ctaUrl && (
        <Link href={ctaUrl} className="mt-6 inline-flex font-semibold text-join-orange-dark hover:underline">{ctaLabel}</Link>
      )}
    </Shell>
  )
}
