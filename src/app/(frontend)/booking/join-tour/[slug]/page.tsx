import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { BookingForm } from '@/components/booking/BookingForm'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { PageSeo } from '@/components/seo/PageSeo'
import { stripeEnabled } from '@/lib/payments/stripe'
import { buildMetadata } from '@/lib/seo/metadata'
import { getSite } from '@/lib/site'
import { BASE_PATH, BOOK_PATH, getTourDetail, normalizeTour, seatsLeft } from '@/lib/tour-data'

export const dynamic = 'force-dynamic'
type Args = { params: Promise<{ slug: string }>; searchParams: Promise<{ departure?: string; date?: string; cancelled?: string }> }

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const [{ slug }, site] = await Promise.all([params, getSite()])
  const data = await getTourDetail('join-in', slug)
  return buildMetadata(site, { title: `Book ${data?.doc.title || 'tour'} | ${site.name}`, description: `Book the ${data?.doc.title || 'tour'}. Pay ${site.depositPercent}% now and the balance on arrival.`, path: `${BOOK_PATH['join-in']}/${slug}`, noindex: true })
}

export default async function Page({ params, searchParams }: Args) {
  const [{ slug }, sp, site] = await Promise.all([params, searchParams, getSite()])
  const data = await getTourDetail('join-in', slug)
  if (!data) notFound()
  const { doc, card, departures } = data
  const n = normalizeTour('join-in', doc)
  const path = `${BOOK_PATH['join-in']}/${slug}`
  const crumbs = [{ name: 'Home', url: '/' }, { name: doc.title, url: `${BASE_PATH['join-in']}/${slug}` }, { name: 'Book', url: path }]

  // Determine booking origin: calendar (date picked on card) vs table (departure id clicked)
  const fromCalendar = Boolean(sp.date && !sp.departure)
  const calendarDate = sp.date || ''

  const mpesa = Boolean((process.env.MPESA_SHORTCODE && process.env.MPESA_PASSKEY) && (card.currency === 'KES' || process.env.MPESA_FX_RATE))
  return (
    <>
      <PageSeo path={path} name={`Book ${doc.title}`} crumbs={crumbs} />
      <Breadcrumbs items={crumbs} />
      <div className="container mx-auto px-4 pb-12 pt-6">
        <h1 className="font-heading text-3xl font-extrabold text-join-ink sm:text-4xl">Book the {doc.title}</h1>
        <p id="page-answer" className="mt-2 max-w-3xl text-lg text-join-mute">{fromCalendar ? `You chose ${calendarDate}. Add your travellers and send your enquiry. We will confirm availability and departure dates shortly.` : 'Pick a group departure, add your travellers and send your enquiry. We will confirm availability shortly.'}</p>
        <div className="mt-6">
          <BookingForm
            kind="join-in"
            slug={slug}
            title={doc.title}
            currency={card.currency}
            depositPercent={site.depositPercent}
            basePrice={doc.pricePerPerson || card.price}
            childPrice={doc.childPricing || undefined}
            singleSupplement={doc.singleSupplement || undefined}
            groupPricing={n.groupPricing}
            departures={departures.filter((d) => seatsLeft(d) > 0).map((d) => ({ id: d.id, date: d.departureDate, returnDate: d.returnDate, seats: seatsLeft(d), price: d.priceOverride ?? card.price }))}
            minTravellers={n.groupMin}
            maxTravellers={n.groupMax}
            extras={n.extras}
            methods={{ card: stripeEnabled(), mpesa }}
            preselectedDeparture={sp.departure}
            preselectedDate={calendarDate}
            fromCalendar={fromCalendar}
            minDate={new Date(Date.now() + 3 * 864e5).toISOString().slice(0, 10)}
            phone={site.phone}
            email={site.email}
            cancelled={sp.cancelled === '1'}
          />
        </div>
      </div>
    </>
  )
}
