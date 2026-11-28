import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { TourCard } from '@/components/home/TourCard'
import RichText from '@/components/RichText'
import { CmsImage, isMedia } from '@/components/cms/CmsImage'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { PageToc } from '@/components/seo/PageToc'
import { StructuredData } from '@/components/seo/StructuredData'
import { keywordsOf } from '@/fields/seo'
import { buildMetadata } from '@/lib/seo/metadata'
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/seo/schema-enhanced'
import { getSite } from '@/lib/site'
import { getTourCards } from '@/lib/tour-data'
import { lexicalToText } from '@/utilities/lexical'
import { formatDate } from '@/utilities/money'
import { getPayloadServer } from '@/utilities/payloadServer'

export const revalidate = 300
type Args = { params: Promise<{ slug: string }> }

async function load(slug: string) {
  const payload = await getPayloadServer()
  const res = await payload.find({ collection: 'destinations', where: { slug: { equals: slug } }, limit: 1, depth: 2, overrideAccess: true })
  const dest: any = res.docs[0]
  if (!dest) return null
  const faqs = (await payload.find({ collection: 'faqs', where: { and: [{ published: { equals: true } }, { relatedDestination: { equals: dest.id } }] }, limit: 20, depth: 0, sort: 'sortOrder', overrideAccess: true })).docs as any[]
  return { dest, faqs }
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const [site, data] = await Promise.all([getSite(), load(slug)])
  if (!data) return { title: 'Destination not found', robots: { index: false, follow: false } }
  const d = data.dest
  const img = isMedia(d.featuredImage) ? d.featuredImage : null
  return buildMetadata(site, {
    title: d.meta?.title || `${d.name} Safari | Join-in & Budget Tours | ${site.name}`,
    description: d.meta?.description || d.seoExtras?.answerSummary || lexicalToText(d.description).slice(0, 155),
    path: `/destinations/${d.slug}`,
    keywords: keywordsOf(d),
    modified: d.updatedAt,
    image: img ? { url: img.url!, alt: img.alt || undefined, width: img.width || undefined, height: img.height || undefined } : null,
  })
}

export default async function DestinationPage({ params }: Args) {
  const { slug } = await params
  const [site, data] = await Promise.all([getSite(), load(slug)])
  if (!data) notFound()
  const { dest, faqs } = data
  const path = `/destinations/${dest.slug}`
  const crumbs = [{ name: 'Home', url: '/' }, { name: 'Destinations', url: '/destinations' }, { name: dest.name, url: path }]
  const tours = await getTourCards({ kind: 'both', destinationId: dest.id })
  const faqList = faqs.map((f) => ({ question: f.question, answer: lexicalToText(f.answer) }))
  const answer = dest.seoExtras?.answerSummary

  return (
    <article>
      <StructuredData
        schemas={[
          webPageSchema(site, { path, name: `${dest.name} safaris`, description: answer, keywords: keywordsOf(dest), modified: dest.updatedAt, published: dest.createdAt, image: isMedia(dest.featuredImage) && dest.featuredImage.url ? { url: dest.featuredImage.url, alt: dest.featuredImage.alt || undefined } : undefined }),
          breadcrumbSchema(site, crumbs, path),
          { '@type': 'TouristDestination', '@id': `${site.url}${path}#place`, name: dest.name, description: answer || lexicalToText(dest.description).slice(0, 300), url: `${site.url}${path}`, touristType: ['Group travellers', 'Budget travellers'] },
          faqPageSchema(site, path, faqList),
        ]}
      />
      <Breadcrumbs items={crumbs} />
      <header className="container mx-auto px-4 pb-4 pt-6">
        <h1 className="font-heading text-3xl font-extrabold leading-tight text-join-ink sm:text-4xl lg:text-5xl">{dest.name} safaris</h1>
        {answer && <p id="page-answer" data-speakable className="mt-3 max-w-3xl text-lg font-medium text-join-mute">{answer}</p>}
      </header>
      <PageToc items={[{ id: 'about-h', label: `About ${dest.name}` }, ...(dest.attractions?.length ? [{ id: 'top-sights', label: 'What to see' }] : []), ...(dest.bestTravelPeriod ? [{ id: 'best-time', label: 'Best time to visit' }] : []), { id: 'tours', label: 'Tours' }, ...(faqList.length ? [{ id: 'faq-h', label: 'FAQ' }] : [])]} updated={dest.updatedAt} by={site.name} />
      <div className="container mx-auto mt-6 grid gap-10 px-4 py-6">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <section aria-labelledby="about-h">
            <h2 id="about-h" className="font-heading text-2xl font-extrabold text-join-ink">About {dest.name}</h2>
            <div className="mt-3 text-join-mute"><RichText data={dest.description} enableGutter={false} enableProse={false} className="space-y-3" /></div>
          </section>
          <CmsImage media={dest.featuredImage} alt={`${dest.name} wildlife and landscape`} priority sizes="(min-width:1024px) 560px, 100vw" className="h-auto w-full rounded-2xl object-cover" fallbackClassName="h-64 w-full rounded-2xl" />
        </div>
        {dest.attractions?.length > 0 && (
          <section aria-labelledby="see-h" id="top-sights" className="max-w-3xl">
            <h2 id="see-h" className="font-heading text-2xl font-extrabold text-join-ink">What can I see in {dest.name}?</h2>
            <dl className="mt-4 grid gap-3">
              {dest.attractions.map((a: any, i: number) => (
                <div key={i} data-speakable className="rounded-2xl bg-join-soft p-4"><dt className="font-heading font-bold text-join-ink">{a.name}</dt><dd className="mt-1 text-sm text-join-mute">{a.description}</dd></div>
              ))}
            </dl>
          </section>
        )}
        {dest.bestTravelPeriod && (
          <section aria-labelledby="when-h" id="best-time" className="max-w-3xl">
            <h2 id="when-h" className="font-heading text-2xl font-extrabold text-join-ink">When is the best time to visit {dest.name}?</h2>
            <p data-speakable className="mt-3 text-join-mute">{dest.bestTravelPeriod}</p>
            <p className="mt-3 text-join-mute">Pick a join-in departure on a fixed date, or a budget tour on a date you choose. Both start with a {site.depositPercent}% deposit, with the balance paid on arrival.</p>
          </section>
        )}
        <section aria-labelledby="tours-h" id="tours">
          <h2 id="tours-h" className="font-heading text-2xl font-extrabold text-join-ink">Tours to {dest.name}</h2>
          {tours.length ? (
            <ul className="mt-4 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">{tours.map((t) => <li key={t.id}><TourCard tour={t} /></li>)}</ul>
          ) : <p className="mt-3 text-join-mute">Tours to {dest.name} are being added.</p>}
        </section>
        {faqList.length > 0 && (
          <section aria-labelledby="faq-h" className="max-w-3xl">
            <h2 id="faq-h" className="font-heading text-2xl font-extrabold text-join-ink">{dest.name} safari FAQ</h2>
            <div className="mt-4 grid gap-3">{faqs.map((f) => (
              <div key={f.id} className="rounded-2xl border border-join-line bg-white p-4"><h3 className="font-heading font-bold text-join-ink">{f.question}</h3><div data-speakable className="mt-1 text-sm text-join-mute"><RichText data={f.answer} enableGutter={false} enableProse={false} /></div></div>
            ))}</div>
          </section>
        )}
      </div>
    </article>
  )
}
