import type { Metadata } from 'next'

import { keywordsOf } from '@/fields/seo'
import { getCmsPage } from '@/lib/cms-page'
import { buildMetadata } from '@/lib/seo/metadata'
import { getSite } from '@/lib/site'

/** Metadata for a route whose copy lives in a CMS page with the same slug. */
export async function cmsPageMetadata(slug: string, path: string, fallbackTitle: string): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getCmsPage(slug)])
  return buildMetadata(site, {
    title: page?.meta?.title || `${page?.title || fallbackTitle} | ${site.name}`,
    description: page?.meta?.description || page?.seoExtras?.answerSummary || site.description,
    path,
    keywords: keywordsOf(page),
    modified: page?.updatedAt,
  })
}

/** Private/transactional pages: not indexed, not followed. */
export async function noindexMetadata(title: string, path: string): Promise<Metadata> {
  const site = await getSite()
  return buildMetadata(site, { title: `${title} | ${site.name}`, description: title, path, noindex: true })
}
