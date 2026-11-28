import Link from 'next/link'
import React from 'react'
import { Search } from 'lucide-react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { TourCard } from '@/components/home/TourCard'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { PageToc, tocFromBlocks } from '@/components/seo/PageToc'
import { StructuredData } from '@/components/seo/StructuredData'
import { keywordsOf } from '@/fields/seo'
import { getCmsPage } from '@/lib/cms-page'
import { breadcrumbSchema, itemListSchema, webPageSchema } from '@/lib/seo/schema-enhanced'
import { getSite } from '@/lib/site'
import { BASE_PATH, getTourCards, KIND_LABEL, type TourKind } from '@/lib/tour-data'
import { formatDate } from '@/utilities/money'
import { getPayloadServer } from '@/utilities/payloadServer'

export type ListingParams = { destination?: string; sort?: string; date?: string; travellers?: string }

const dedupeBySlug = (docs: any[]) => Array.from(new Map(docs.map((d) => [d.slug, d])).values())

export async function TourListingPage({ kind, params }: { kind: TourKind; params: ListingParams }) {
  const path = BASE_PATH[kind]
  const [site, page, payload] = await Promise.all([getSite(), getCmsPage(path.slice(1)), getPayloadServer()])
  const dests = dedupeBySlug(((await payload.find({ collection: 'destinations', limit: 50, depth: 0, select: { name: true, slug: true }, sort: 'name', overrideAccess: true })).docs as any[]))
  const active = dests.find((d) => d.slug === params.destination)
  let tours = await getTourCards({ kind, destinationId: active?.id })
  if (params.sort === 'price') tours = [...tours].sort((a, b) => a.price - b.price)
  if (params.sort === 'duration') tours = [...tours].sort((a, b) => a.days - b.days)
  if (params.sort === 'rating') tours = [...tours].sort((a, b) => (b.rating || 0) - (a.rating || 0))

  const title = page?.title || `${KIND_LABEL[kind]}s`
  const crumbs = [{ name: 'Home', url: '/' }, { name: title, url: path }]
  const answer = page?.seoExtras?.answerSummary

  return (
    <article>
      <StructuredData
        schemas={[
          webPageSchema(site, { path, name: title, description: page?.meta?.description || answer, type: 'CollectionPage', keywords: keywordsOf(page), published: page?.publishedAt || page?.createdAt, modified: page?.updatedAt || new Date().toISOString() }),
          breadcrumbSchema(site, crumbs, path),
          itemListSchema(site, path, title, tours.map((t) => ({ name: t.title, url: t.href, image: (t.image as any)?.url }))),
        ]}
      />
      <Breadcrumbs items={crumbs} />
      <header className="container mx-auto px-4 pb-2 pt-6">
        <h1 className="font-heading text-3xl font-extrabold leading-tight text-join-ink sm:text-4xl lg:text-5xl">{title}</h1>
        {answer && <p id="page-answer" data-speakable className="mt-3 max-w-3xl text-lg font-medium leading-relaxed text-join-mute">{answer}</p>}
      </header>
      <PageToc items={[{ id: 'tours', label: 'Available tours' }, ...tocFromBlocks(page?.layout)]} updated={page?.updatedAt || new Date().toISOString()} by={site.name} />

      <section aria-labelledby="tours-h" className="container mx-auto px-4 py-6" id="tours">
        <h2 id="tours-h" className="sr-only">{title} available now</h2>
        <form action={path} method="get" role="search" aria-label={`Filter ${title}`} {...({ toolname: `filter-${kind}-tours`, tooldescription: `Filter ${title} by destination and sort order` } as Record<string, string>)} className="mb-6 flex flex-wrap items-end gap-3 rounded-2xl bg-join-soft p-4">
          <label className="text-sm font-semibold text-join-ink">
            Destination
            <select name="destination" defaultValue={params.destination || ''} className="mt-1 block min-w-48 rounded-lg border border-join-line bg-white px-3 py-2 text-sm font-normal">
              <option value="">Any destination</option>
              {dests.map((d, i) => <option key={`${d.slug}-${i}`} value={d.slug}>{d.name}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold text-join-ink">
            Sort by
            <select name="sort" defaultValue={params.sort || ''} className="mt-1 block rounded-lg border border-join-line bg-white px-3 py-2 text-sm font-normal">
              <option value="">Newest</option>
              <option value="price">Lowest price</option>
              <option value="duration">Shortest trip</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
          <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-join-orange px-5 py-2.5 text-sm font-semibold text-join-ink hover:brightness-105">
            <Search aria-hidden="true" className="h-4 w-4" />Apply
          </button>
          <p role="status" className="ml-auto text-sm text-join-mute">{tours.length} {tours.length === 1 ? 'tour' : 'tours'} found{active ? ` in ${active.name}` : ''}</p>
        </form>
        {tours.length ? (
          <ul className="grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {tours.map((t, i) => <li key={t.id}><TourCard tour={t} priority={i < 4} /></li>)}
          </ul>
        ) : (
          <p className="rounded-2xl border border-join-line p-8 text-center text-join-mute">No tours match this filter. <Link className="font-semibold text-join-orange-dark underline" href={path}>Show all {title.toLowerCase()}</Link></p>
        )}
      </section>

      <div className="mt-6"><RenderBlocks blocks={page?.layout || []} pagePath={path} /></div>
    </article>
  )
}
