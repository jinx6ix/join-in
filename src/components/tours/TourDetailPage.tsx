import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import { ArrowRight, CalendarDays, Check, Clock, MapPin, Phone, Star, Users, X } from 'lucide-react'

import { TourCard } from '@/components/home/TourCard'
import RichText from '@/components/RichText'
import { CmsIcon } from '@/components/cms/CmsIcon'
import { CmsImage, isMedia } from '@/components/cms/CmsImage'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { StructuredData } from '@/components/seo/StructuredData'
import { keywordsOf } from '@/fields/seo'
import { buildMetadata } from '@/lib/seo/metadata'
import { breadcrumbSchema, eventSchema, faqPageSchema, tourProductSchema, webPageSchema } from '@/lib/seo/schema-enhanced'
import { getSite } from '@/lib/site'
import { BASE_PATH, BOOK_PATH, getTourDetail, KIND_LABEL, normalizeTour, seatsLeft, type TourKind } from '@/lib/tour-data'
import { lexicalToText } from '@/utilities/lexical'
import { formatDate, money } from '@/utilities/money'

const mediaOf = (m: unknown) => (isMedia(m) && m.url ? { url: m.url, alt: m.alt || undefined, width: m.width || undefined, height: m.height || undefined, credit: m.creditText || undefined } : null)

export async function tourMetadata(kind: TourKind, slug: string): Promise<Metadata> {
  const [site, data] = await Promise.all([getSite(), getTourDetail(kind, slug)])
  if (!data) return { title: 'Tour not found', robots: { index: false, follow: false } }
  const { doc, card } = data
  const kw = keywordsOf(doc)
  return buildMetadata(site, {
    title: doc.meta?.title || `${doc.title} | ${KIND_LABEL[kind]} from ${money(card.price, card.currency)}`,
    description: doc.meta?.description || doc.seoExtras?.answerSummary || doc.shortDescription,
    path: `${BASE_PATH[kind]}/${slug}`,
    keywords: kw.length ? kw : [doc.title, `${KIND_LABEL[kind].toLowerCase()} Kenya`],
    modified: doc.updatedAt,
    published: doc.publishedAt || doc.createdAt,
    image: mediaOf(doc.meta?.image) || mediaOf(doc.featuredImage),
  })
}

const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className="scroll-mt-24 font-heading text-2xl font-extrabold text-join-ink">{children}</h2>
)

export async function TourDetailPage({ kind, slug }: { kind: TourKind; slug: string }) {
  const [site, data] = await Promise.all([getSite(), getTourDetail(kind, slug)])
  if (!data) notFound()
  const { doc, card, departures, reviews, related } = data
  const n = normalizeTour(kind, doc)
  const path = `${BASE_PATH[kind]}/${slug}`
  const book = `${BOOK_PATH[kind]}/${slug}`
  const label = KIND_LABEL[kind]
  const listLabel = kind === 'join-in' ? 'Join Tours' : 'Budget Tours'
  const crumbs = [{ name: 'Home', url: '/' }, { name: listLabel, url: BASE_PATH[kind] }, { name: doc.title, url: path }]
  const pct = site.depositPercent
  const deposit = Math.round((card.price * pct) / 100)
  const answer = doc.seoExtras?.answerSummary || doc.shortDescription
  const open = departures.filter((d) => seatsLeft(d) > 0)

  const quick = [
    { question: `How much does the ${doc.title} cost?`, answer: `The ${doc.title} costs from ${money(card.price, card.currency)} per person. Pay a ${pct}% deposit (${money(deposit, card.currency)}) to secure your place and the balance on arrival.` },
    { question: `How long is the ${doc.title}?`, answer: `It lasts ${card.days} ${card.days === 1 ? 'day' : 'days'}${card.nights ? ` and ${card.nights} nights` : ''}${n.start ? ` and starts in ${n.start}` : ''}.` },
    ...(n.includes.length ? [{ question: `What is included in the ${doc.title}?`, answer: `Included: ${n.includes.slice(0, 8).join(', ')}.` }] : []),
    { question: `How do I pay for the ${doc.title}?`, answer: `Pay ${pct}% online or by card to confirm your booking. You pay the rest when you arrive.` },
  ]
  const faqs = [...(doc.faqs || []).map((f: any) => ({ question: f.question, answer: lexicalToText(f.answer) })), ...quick]

  const images = [doc.featuredImage, ...(doc.gallery || []).map((g: any) => g.image)].map(mediaOf).filter(Boolean) as NonNullable<ReturnType<typeof mediaOf>>[]
  const v = doc.video || {}
  const thumb = mediaOf(v.thumbnail) || images[0]
  const video = v.embedUrl || v.contentUrl ? { name: v.title || doc.title, description: v.description || doc.shortDescription, thumbnailUrl: thumb?.url || '', uploadDate: v.uploadDate || doc.createdAt, embedUrl: v.embedUrl, contentUrl: v.contentUrl, duration: v.duration } : null
  const nextDeparture = open[0]?.departureDate

  const schemas = [
    webPageSchema(site, { path, name: doc.title, description: answer, type: 'ItemPage', keywords: keywordsOf(doc), published: doc.publishedAt || doc.createdAt, modified: doc.updatedAt, mainEntityId: `${site.url}${path}#tour`, image: images[0] }),
    breadcrumbSchema(site, crumbs, path),
    tourProductSchema(site, {
      path, name: doc.title, description: answer, kind, durationDays: card.days, price: card.price, currency: card.currency,
      images, startLocation: n.start, keywords: keywordsOf(doc), availability: departures.length && !open.length ? 'SoldOut' : 'InStock',
      priceValidUntil: (nextDeparture || new Date(Date.now() + 365 * 864e5).toISOString()).slice(0, 10),
      rating: card.rating ? { value: card.rating, count: card.reviewCount } : null,
      reviews: reviews.slice(0, 10).map((r) => ({ author: r.customerName, body: r.reviewText, rating: r.rating, date: r.createdAt?.slice(0, 10) })),
      video, itinerary: (doc.itinerary || []).map((d: any) => ({ name: `Day ${d.dayNumber}: ${d.title}`, text: lexicalToText(d.description) })),
    }),
    faqPageSchema(site, path, faqs),
    ...departures.slice(0, 10).map((d) => eventSchema(site, { id: String(d.id), tourName: doc.title, tourPath: path, start: d.departureDate, end: d.returnDate, location: n.start, description: card.summary || doc.title, image: images[0]?.url, price: d.priceOverride ?? card.price, currency: card.currency, soldOut: seatsLeft(d) <= 0 || d.departureStatus === 'sold-out' })),
  ]

  const facts = [
    { icon: Clock, k: 'Duration', v: `${card.days} ${card.days === 1 ? 'day' : 'days'}${card.nights ? ` / ${card.nights} nights` : ''}` },
    { icon: MapPin, k: 'Starts in', v: n.start },
    { icon: Users, k: 'Group size', v: n.groupMax ? `${n.groupMin || 1}–${n.groupMax} travellers` : undefined },
    { icon: CalendarDays, k: kind === 'join-in' ? 'Departures' : 'Dates', v: kind === 'join-in' ? (open.length ? `${open.length} upcoming` : 'Ask us') : 'Flexible: you choose' },
  ].filter((f) => f.v)

  return (
    <article>
      <StructuredData schemas={schemas} />
      <Breadcrumbs items={crumbs} />

      <header className="container mx-auto grid gap-8 px-4 pb-6 pt-6 lg:grid-cols-[1fr_360px]">
        <div>
          <p className="inline-block rounded-lg bg-join-orange px-3 py-1 text-xs font-bold text-join-ink">{label}</p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-join-ink sm:text-4xl lg:text-5xl">{doc.title}</h1>
          {answer && <p id="page-answer" data-speakable className="mt-3 max-w-3xl text-lg font-medium leading-relaxed text-join-mute">{answer}</p>}
          {card.rating && card.reviewCount > 0 && (
            <p className="mt-3 flex items-center gap-1.5 font-semibold"><Star aria-hidden="true" className="h-5 w-5 fill-[#e89a00] text-[#e89a00]" />{card.rating.toFixed(1)} <a href="#reviews" className="font-normal text-join-orange-dark underline">({card.reviewCount} reviews)</a></p>
          )}
          <div className="mt-5 overflow-hidden rounded-2xl">
            <CmsImage media={doc.featuredImage} alt={mediaOf(doc.featuredImage)?.alt || `${doc.title} safari in Kenya`} priority sizes="(min-width:1024px) 780px, 100vw" className="h-auto max-h-[460px] w-full object-cover" fallbackClassName="h-64 w-full" />
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.k} className="rounded-xl bg-join-soft p-3">
                <dt className="flex items-center gap-2 text-xs font-semibold text-join-mute"><f.icon aria-hidden="true" className="h-4 w-4 text-join-orange-dark" />{f.k}</dt>
                <dd className="mt-1 text-sm font-bold text-join-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside aria-labelledby="book-card-h" className="self-start rounded-2xl border border-join-line bg-white p-5 shadow-md lg:sticky lg:top-24">
          <h2 id="book-card-h" className="font-heading text-lg font-bold text-join-ink">Book this {label.toLowerCase()}</h2>
          <p className="mt-2 text-sm text-join-mute">From</p>
          <p className="font-heading text-4xl font-extrabold text-join-ink">{money(card.price, card.currency)}<span className="text-base font-medium text-join-mute"> per person</span></p>
          <p className="mt-3 rounded-lg bg-join-soft p-3 text-sm text-join-ink">Pay only <strong>{pct}% ({money(deposit, card.currency)})</strong> online or by card to confirm. Pay the balance on arrival.</p>

          <form action={book} method="get" aria-label={`Check dates and book ${doc.title}`} {...({ toolname: 'startBooking', tooldescription: `Start a booking for ${doc.title}. Choose a departure or date, then continue to the booking page.` } as Record<string, string>)} className="mt-4 grid gap-3">
            {kind === 'join-in' ? (
              <label className="text-sm font-semibold text-join-ink">Choose departure date
                <input type="date" name="date" min={new Date(Date.now() + 3 * 864e5).toISOString().slice(0, 10)} className="mt-1 block w-full rounded-lg border border-join-line bg-white px-3 py-2 text-sm font-normal" />
              </label>
            ) : (
              <label className="text-sm font-semibold text-join-ink">Travel date
                <input type="date" name="date" min={new Date(Date.now() + 3 * 864e5).toISOString().slice(0, 10)} className="mt-1 block w-full rounded-lg border border-join-line bg-white px-3 py-2 text-sm font-normal" {...({ toolparamdescription: 'Preferred start date, YYYY-MM-DD' } as Record<string, string>)} />
              </label>
            )}
            <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-join-orange px-5 py-3 font-semibold text-join-ink hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-join-blue">
              Book now <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </form>
          <p className="mt-3 text-sm text-join-mute">Questions? <a className="font-semibold text-join-orange-dark underline" href={site.phoneHref}><Phone aria-hidden="true" className="mr-1 inline h-3.5 w-3.5" />{site.phone}</a> or <a className="font-semibold text-join-orange-dark underline" href={`mailto:${site.email}`}>{site.email}</a></p>
          <p className="mt-3 text-xs text-join-mute"><Link href="/payment-terms" className="underline">Payment terms</Link></p>
        </aside>
      </header>

      <nav aria-label="On this page" className="container mx-auto px-4">
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {[['overview', 'Overview'], ['itinerary', 'Itinerary'], ['included', "What's included"], [kind === 'join-in' ? 'departures' : 'pricing', kind === 'join-in' ? 'Departures' : 'Pricing'], ['quick-answers', 'Quick answers'], ...(reviews.length ? [['reviews', 'Reviews']] : []), ['faq', 'FAQ']].map(([id, l]) => (
            <li key={id}><a className="text-join-orange-dark hover:underline" href={`#${id}`}>{l}</a></li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-join-mute">Last updated <time dateTime={String(doc.updatedAt).slice(0, 10)}>{formatDate(doc.updatedAt)}</time></p>
      </nav>

      <div className="container mx-auto grid gap-12 px-4 py-10">
        <section aria-labelledby="overview" className="max-w-3xl">
          <H2 id="overview">{doc.title} overview</H2>
          <div className="mt-3 text-join-mute"><RichText data={doc.fullDescription} enableGutter={false} enableProse={false} className="space-y-3" /></div>
          {doc.bestFor && <p className="mt-3 font-semibold text-join-ink">Best for: <span className="font-normal text-join-mute">{doc.bestFor}</span></p>}
          {doc.highlights?.length > 0 && (
            <ul className="mt-5 grid list-none gap-3 p-0 sm:grid-cols-2">
              {doc.highlights.map((h: any, i: number) => (
                <li key={i} className="flex items-center gap-3 rounded-xl border border-join-line p-3 text-sm font-medium"><CmsIcon name={h.icon} className="h-6 w-6 shrink-0 text-join-orange-dark" />{h.text}</li>
              ))}
            </ul>
          )}
        </section>

        {doc.itinerary?.length > 0 && (
          <section aria-labelledby="itinerary" className="max-w-3xl">
            <H2 id="itinerary">Day-by-day itinerary</H2>
            <ol className="mt-4 grid list-none gap-4 p-0">
              {doc.itinerary.map((d: any) => (
                <li key={d.dayNumber} className="rounded-2xl border border-join-line bg-white p-5">
                  <h3 className="font-heading text-lg font-bold text-join-ink"><span className="mr-2 text-join-orange-dark">Day {d.dayNumber}</span>{d.title}</h3>
                  <div className="mt-2 text-sm text-join-mute"><RichText data={d.description} enableGutter={false} enableProse={false} className="space-y-2" /></div>
                  {d.activities?.length > 0 && <ul className="mt-2 list-disc pl-5 text-sm text-join-mute">{d.activities.map((a: any, i: number) => <li key={i}>{a.activity}</li>)}</ul>}
                  <p className="mt-2 text-xs text-join-mute">{[d.meals && `Meals: ${d.meals}`, d.accommodation && `Stay: ${d.accommodation}`, d.transport && `Transport: ${d.transport}`].filter(Boolean).join(' · ')}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section aria-labelledby="included" className="grid gap-6 md:grid-cols-2">
          <div>
            <H2 id="included">What is included</H2>
            <ul className="mt-3 grid list-none gap-2 p-0">{n.includes.map((x) => <li key={x} className="flex gap-2 text-sm"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-green-700" />{x}</li>)}</ul>
          </div>
          <div>
            <h3 className="font-heading text-2xl font-extrabold text-join-ink">Not included</h3>
            <ul className="mt-3 grid list-none gap-2 p-0">{n.excludes.map((x) => <li key={x} className="flex gap-2 text-sm"><X aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />{x}</li>)}</ul>
            {n.extras.length > 0 && <><h3 className="mt-5 font-heading text-lg font-bold text-join-ink">Optional extras</h3><ul className="mt-2 list-disc pl-5 text-sm text-join-mute">{n.extras.map((x) => <li key={x}>{x}</li>)}</ul></>}
          </div>
        </section>

        {kind === 'join-in' ? (
          <section aria-labelledby="departures">
            <H2 id="departures">Upcoming departures for {doc.title}</H2>
            {departures.length ? (
              <div className="mt-4 overflow-x-auto rounded-2xl border border-join-line bg-white" tabIndex={0} role="region" aria-label="Departure dates">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <caption className="sr-only">Upcoming departures for {doc.title}</caption>
                  <thead><tr className="bg-join-soft"><th scope="col" className="px-4 py-3">Departs</th><th scope="col" className="px-4 py-3">Returns</th><th scope="col" className="px-4 py-3">Total seats</th><th scope="col" className="px-4 py-3">Seats left</th><th scope="col" className="px-4 py-3">Price remain</th><th scope="col" className="px-4 py-3"><span className="sr-only">Book</span></th></tr></thead>
                  <tbody>
                    {departures.map((d) => {
                      const left = seatsLeft(d)
                      const cap = d.capacity || 0
                      return (
                        <tr key={d.id} className="border-t border-join-line">
                          <th scope="row" className="px-4 py-3 font-semibold"><time dateTime={String(d.departureDate).slice(0, 10)}>{formatDate(d.departureDate)}</time>{d.departureStatus === 'confirmed' ? <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-xs font-bold text-green-700">Confirmed</span> : null}</th>
                          <td className="px-4 py-3">{d.returnDate ? <time dateTime={String(d.returnDate).slice(0, 10)}>{formatDate(d.returnDate)}</time> : '—'}</td>
                          <td className="px-4 py-3">{cap}</td>
                          <td className="px-4 py-3">{left > 0 ? left : 'Fully booked'}</td>
                          <td className="px-4 py-3">{money(d.priceOverride ?? card.price, card.currency)}</td>
                          <td className="px-4 py-3">{left > 0 ? <Link className="font-semibold text-join-orange-dark underline" href={`${book}?departure=${d.id}`}>Book this date</Link> : null}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            ) : <p className="mt-3 text-join-mute">New dates are being added. <a className="font-semibold text-join-orange-dark underline" href={`mailto:${site.email}?subject=${encodeURIComponent(doc.title + ' dates')}`}>Ask us for the next departure</a>.</p>}
          </section>
        ) : (
          <section aria-labelledby="pricing" className="max-w-3xl">
            <H2 id="pricing">Pricing by group size</H2>
            <p className="mt-2 text-join-mute">Budget tours run on dates you choose. The more travellers, the lower the price per person.</p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-join-line bg-white" tabIndex={0} role="region" aria-label="Budget tour pricing">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">Price per person for {doc.title}</caption>
                <thead><tr className="bg-join-soft"><th scope="col" className="px-4 py-3">Travellers</th><th scope="col" className="px-4 py-3">Price per person</th></tr></thead>
                <tbody>
                  <tr className="border-t border-join-line"><th scope="row" className="px-4 py-3">Standard rate</th><td className="px-4 py-3">{money(doc.pricePerPerson || card.price, card.currency)}</td></tr>
                  {n.groupPricing.map((g) => <tr key={g.minTravellers} className="border-t border-join-line"><th scope="row" className="px-4 py-3">{g.minTravellers}+ travellers</th><td className="px-4 py-3">{money(g.pricePerPerson, card.currency)}</td></tr>)}
                  {n.seasonalPricing.map((s) => <tr key={s.season} className="border-t border-join-line"><th scope="row" className="px-4 py-3">{s.season}</th><td className="px-4 py-3">{money(s.pricePerPerson, card.currency)}</td></tr>)}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section aria-labelledby="quick-answers" className="max-w-3xl">
          <H2 id="quick-answers">Quick answers</H2>
          <dl className="mt-4 grid gap-3">
            {quick.map((q) => <div key={q.question} data-speakable className="rounded-2xl bg-join-soft p-4"><dt className="font-heading font-bold text-join-ink">{q.question}</dt><dd className="mt-1 text-sm text-join-mute">{q.answer}</dd></div>)}
          </dl>
        </section>

        {reviews.length > 0 && (
          <section aria-labelledby="reviews" className="max-w-3xl">
            <H2 id="reviews">Traveller reviews</H2>
            <ul className="mt-4 grid list-none gap-3 p-0">
              {reviews.slice(0, 6).map((r) => (
                <li key={r.id} className="rounded-2xl border border-join-line bg-white p-4">
                  <p className="flex items-center gap-1 text-sm font-semibold"><Star aria-hidden="true" className="h-4 w-4 fill-[#e89a00] text-[#e89a00]" />{r.rating}/5 <span className="font-normal text-join-mute">· {r.customerName}</span></p>
                  <p className="mt-1 text-sm text-join-mute">{r.reviewText}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="faq" className="max-w-3xl">
          <H2 id="faq">{doc.title} FAQ</H2>
          <div className="mt-4 grid gap-3">
            {(doc.faqs || []).map((f: any, i: number) => (
              <div key={i} className="rounded-2xl border border-join-line bg-white p-4">
                <h3 className="font-heading font-bold text-join-ink">{f.question}</h3>
                <div className="mt-1 text-sm text-join-mute"><RichText data={f.answer} enableGutter={false} enableProse={false} /></div>
              </div>
            ))}
          </div>
        </section>

        {images.length > 1 && (
          <section aria-labelledby="gallery">
            <H2 id="gallery">Photo gallery</H2>
            <ul className="mt-4 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3">
              {images.slice(1, 7).map((im, i) => <li key={i}><CmsImage media={im} alt={im.alt || `${doc.title} photo ${i + 1}`} sizes="(min-width:768px) 380px, 50vw" className="h-44 w-full rounded-xl object-cover" /></li>)}
            </ul>
          </section>
        )}

        {video && v.embedUrl && (
          <section aria-labelledby="video">
            <H2 id="video">{doc.title} video</H2>
            <iframe title={video.name} src={v.embedUrl} loading="lazy" allowFullScreen className="mt-4 aspect-video w-full max-w-3xl rounded-2xl border-0" />
          </section>
        )}

        {related.length > 0 && (
          <section aria-labelledby="related">
            <H2 id="related">More {listLabel.toLowerCase()} you may like</H2>
            <ul className="mt-4 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">{related.map((t) => <li key={t.id}><TourCard tour={t} /></li>)}</ul>
          </section>
        )}
      </div>
    </article>
  )
}
