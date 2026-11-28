import type { Metadata } from 'next'

import { TourListingPage, type ListingParams } from '@/components/tours/TourListingPage'
import { keywordsOf } from '@/fields/seo'
import { getCmsPage } from '@/lib/cms-page'
import { buildMetadata } from '@/lib/seo/metadata'
import { getSite } from '@/lib/site'

export const revalidate = 300
const PATH = '/budget-tours'

export async function generateMetadata({ searchParams }: { searchParams: Promise<ListingParams> }): Promise<Metadata> {
  const [site, page, sp] = await Promise.all([getSite(), getCmsPage(PATH.slice(1)), searchParams])
  // Filtered / sorted views point back to the clean canonical URL and are not indexed separately.
  const filtered = Boolean(sp.destination || sp.sort || sp.date || sp.travellers)
  const m = buildMetadata(site, {
    title: page?.meta?.title || `${page?.title || 'Tours'} | ${site.name}`,
    description: page?.meta?.description || page?.seoExtras?.answerSummary || site.description,
    path: PATH,
    keywords: keywordsOf(page),
    modified: page?.updatedAt,
    noindex: filtered,
  })
  return m
}

export default async function Page({ searchParams }: { searchParams: Promise<ListingParams> }) {
  return <TourListingPage kind="budget" params={await searchParams} />
}
