import React from 'react'

import { breadcrumbSchema, webPageSchema } from '@/lib/seo/schema-enhanced'
import { getSite } from '@/lib/site'

import { StructuredData } from './StructuredData'

/** WebPage + BreadcrumbList JSON-LD for simple pages. */
export async function PageSeo({ path, name, description, crumbs, type }: { path: string; name: string; description?: string; crumbs: { name: string; url: string }[]; type?: 'WebPage' | 'CollectionPage' | 'ContactPage' | 'AboutPage' }) {
  const site = await getSite()
  return <StructuredData schemas={[webPageSchema(site, { path, name, description, type, modified: new Date().toISOString() }), breadcrumbSchema(site, crumbs, path)]} />
}
