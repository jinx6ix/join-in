import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { CmsImage } from '@/components/cms/CmsImage'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { PageToc, tocFromBlocks } from '@/components/seo/PageToc'
import { StructuredData } from '@/components/seo/StructuredData'
import { cmsPageMetadata } from '@/lib/cms-meta'
import { getCmsPage } from '@/lib/cms-page'
import { breadcrumbSchema, itemListSchema, webPageSchema } from '@/lib/seo/schema-enhanced'
import { getSite } from '@/lib/site'
import { lexicalToText } from '@/utilities/lexical'
import { formatDate } from '@/utilities/money'
import { getPayloadServer } from '@/utilities/payloadServer'

export const revalidate = 300

const dedupeBySlug = (docs: any[]) => Array.from(new Map(docs.map((d) => [d.slug, d])).values())

export async function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata('destinations', '/destinations', 'Safari destinations')
}

export default async function DestinationsPage() {
  const [site, page, payload] = await Promise.all([getSite(), getCmsPage('destinations'), getPayloadServer()])
  const dests = dedupeBySlug((await payload.find({ collection: 'destinations', limit: 100, depth: 1, sort: 'name', overrideAccess: true })).docs as any[])
  const title = page?.title || 'Safari destinations'
  const crumbs = [{ name: 'Home', url: '/' }, { name: title, url: '/destinations' }]
  return (
    <article>
      <StructuredData schemas={[webPageSchema(site, { path: '/destinations', name: title, description: page?.seoExtras?.answerSummary, type: 'CollectionPage', modified: page?.updatedAt || new Date().toISOString() }), breadcrumbSchema(site, crumbs, '/destinations'), itemListSchema(site, '/destinations', title, dests.map((d) => ({ name: d.name, url: `/destinations/${d.slug}` })))]} />
      <Breadcrumbs items={crumbs} />
      <header className="container mx-auto px-4 pb-2 pt-6">
        <h1 className="font-heading text-3xl font-extrabold text-join-ink sm:text-4xl lg:text-5xl">{title}</h1>
        {page?.seoExtras?.answerSummary && <p id="page-answer" data-speakable className="mt-3 max-w-3xl text-lg font-medium text-join-mute">{page.seoExtras.answerSummary}</p>}
      </header>
      <PageToc items={tocFromBlocks(page?.layout)} updated={page?.updatedAt || new Date().toISOString()} by="JaeTravel" />
      <section aria-labelledby="all-dest" className="container mx-auto px-4 py-6">
        <h2 id="all-dest" className="sr-only">All destinations</h2>
        <ul className="grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {dests.map((d) => (
            <li key={d.id} className="group relative overflow-hidden rounded-2xl border border-join-line bg-white">
              <div className="h-44 overflow-hidden"><CmsImage media={d.featuredImage} alt={`${d.name} safari destination`} sizes="(min-width:1024px) 380px, 50vw" width={760} height={352} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
              <div className="p-5">
                <h3 className="font-heading text-xl font-bold text-join-ink"><Link href={`/destinations/${d.slug}`} className="after:absolute after:inset-0 hover:text-join-orange-dark">{d.name} safaris</Link></h3>
                <p className="mt-1 line-clamp-3 text-sm text-join-mute">{lexicalToText(d.description)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <RenderBlocks blocks={page?.layout || []} pagePath="/destinations" />
    </article>
  )
}
