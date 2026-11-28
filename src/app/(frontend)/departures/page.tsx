import type { Metadata } from 'next'
import React from 'react'

import { UpcomingDeparturesBlock } from '@/blocks/Homepage/UpcomingDeparturesBlock/Component'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { PageToc, tocFromBlocks } from '@/components/seo/PageToc'
import { PageSeo } from '@/components/seo/PageSeo'
import { cmsPageMetadata } from '@/lib/cms-meta'
import { getCmsPage } from '@/lib/cms-page'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata('departures', '/departures', 'Upcoming departures')
}

export default async function DeparturesPage() {
  const page = await getCmsPage('departures')
  const title = page?.title || 'Upcoming departures'
  const crumbs = [{ name: 'Home', url: '/' }, { name: title, url: '/departures' }]
  return (
    <article>
      <PageSeo path="/departures" name={title} description={page?.seoExtras?.answerSummary} crumbs={crumbs} type="CollectionPage" />
      <Breadcrumbs items={crumbs} />
      <header className="container mx-auto px-4 pb-2 pt-6">
        <h1 className="font-heading text-3xl font-extrabold text-join-ink sm:text-4xl lg:text-5xl">{title}</h1>
        {page?.seoExtras?.answerSummary && <p id="page-answer" data-speakable className="mt-3 max-w-3xl text-lg font-medium text-join-mute">{page.seoExtras.answerSummary}</p>}
      </header>
      <PageToc items={tocFromBlocks(page?.layout)} updated={page?.updatedAt || new Date().toISOString()} by="JaeTravel" />
      <div className="mt-6">
        <UpcomingDeparturesBlock heading={`${title} for join-in and budget tours`} departureLimit={36} tourType="both" />
      </div>
      <RenderBlocks blocks={page?.layout || []} pagePath="/departures" />
    </article>
  )
}
