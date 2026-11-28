import type { Metadata } from 'next'

import { abs, type Site } from '@/lib/site'

export interface MetaImage {
  url: string
  alt?: string
  width?: number
  height?: number
}

export interface MetaInput {
  title: string
  description: string
  path: string
  keywords?: string[]
  image?: MetaImage | null
  type?: 'website' | 'article'
  published?: string
  modified?: string
  noindex?: boolean
  authors?: string[]
}

/**
 * Per-page metadata factory. Every indexable page gets: unique title/description, keywords,
 * self-referencing canonical, x-default alternate, full robots directives (large previews),
 * Open Graph and Twitter cards. Pages marked `noindex` (account, checkout) opt out explicitly.
 */
export function buildMetadata(site: Site, m: MetaInput): Metadata {
  const canonical = abs(site, m.path)
  const image = m.image?.url || site.ogImageUrl
  const ogImages = image
    ? [{ url: abs(site, image), width: m.image?.width || 1200, height: m.image?.height || 630, alt: m.image?.alt || m.title }]
    : undefined
  const index = !m.noindex

  return {
    metadataBase: new URL(site.url),
    title: { absolute: m.title },
    description: m.description,
    keywords: m.keywords?.length ? m.keywords : undefined,
    applicationName: site.name,
    authors: (m.authors?.length ? m.authors : [site.name]).map((name) => ({ name })),
    creator: site.name,
    publisher: site.name,
    category: 'travel',
    alternates: { canonical, languages: { 'x-default': canonical, en: canonical } },
    robots: {
      index,
      follow: index,
      googleBot: {
        index,
        follow: index,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      type: m.type || 'website',
      title: m.title,
      description: m.description,
      url: canonical,
      siteName: site.name,
      locale: 'en_US',
      images: ogImages,
      ...(m.type === 'article' ? { publishedTime: m.published, modifiedTime: m.modified } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: m.title,
      description: m.description,
      site: site.twitterHandle,
      creator: site.twitterHandle,
      images: ogImages?.map((i) => i.url),
    },
    other: {
      'geo.region': site.address.country,
      ...(m.modified ? { 'last-modified': m.modified } : {}),
    },
    formatDetection: { telephone: true, email: true, address: false },
  }
}

export function canonicalUrl(site: Site, path = ''): string {
  return abs(site, path)
}
