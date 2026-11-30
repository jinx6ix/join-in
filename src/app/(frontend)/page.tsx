import type { Metadata } from 'next'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { StructuredData } from '@/components/seo/StructuredData'
import { keywordsOf } from '@/fields/seo'
import { buildMetadata } from '@/lib/seo/metadata'
import { breadcrumbSchema, webPageSchema } from '@/lib/seo/schema-enhanced'
import { getSite } from '@/lib/site'
import { formatDate } from '@/utilities/money'
import { getCachedGlobal } from '@/utilities/getGlobals'

export const revalidate = 300

const load = async () => ((await getCachedGlobal('homepage', 10)()) || {}) as any

export async function generateMetadata(): Promise<Metadata> {
  const [site, hp] = await Promise.all([getSite(), load()])
  const ogImg = hp.seo?.ogImage
  const img = ogImg && typeof ogImg === 'object' ? ogImg : null
  return buildMetadata(site, {
    title: hp.seo?.title || site.name,
    description: hp.seo?.description || site.description,
    path: '/',
    keywords: keywordsOf(hp),
    modified: hp.updatedAt,
    image: img ? { url: img.url, alt: img.alt, width: img.width, height: img.height } : null,
  })
}

function contents(blocks: any[]) {
  const out: { id: string; label: string }[] = []
  for (const b of blocks) {
    if (b.published === false) continue
    if (b.blockType === 'richContent' && b.showInContents !== false) out.push({ id: b.anchorId || String(b.heading).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), label: b.heading })
    if (b.blockType === 'featuredTours') out.push({ id: b.anchorId || 'popular-tours', label: b.heading })
    if (b.blockType === 'howItWorks') out.push({ id: 'how-it-works', label: b.heading })
    if (b.blockType === 'comparisonTable') out.push({ id: 'compare', label: b.heading })
    if (b.blockType === 'destinations') out.push({ id: 'destinations', label: b.heading })
    if (b.blockType === 'upcomingDepartures') out.push({ id: 'departures', label: b.heading })
    if (b.blockType === 'faq') out.push({ id: 'faq', label: b.heading })
  }
  return out
}

export default async function HomePage() {
  const [site, hp] = await Promise.all([getSite(), load()])
  const blocks: any[] = hp.layout || []
  const toc = contents(blocks)
  const heroIdx = blocks.findIndex((b) => b.blockType === 'hero')
  const before = heroIdx >= 0 ? blocks.slice(0, heroIdx + 1) : []
  const after = heroIdx >= 0 ? blocks.slice(heroIdx + 1) : blocks
  const hero = blocks[heroIdx]

  return (
    <>
      <StructuredData
        schemas={[
          webPageSchema(site, {
            path: '/',
            name: hp.seo?.title || site.name,
            description: hp.seo?.description,
            keywords: keywordsOf(hp),
            published: hp.createdAt,
            modified: hp.updatedAt,
            speakable: ['#page-answer', '[data-speakable]'],
            image: hero?.backgroundImage?.url ? { url: hero.backgroundImage.url, alt: hero.imageAlt, width: hero.backgroundImage.width, height: hero.backgroundImage.height } : undefined,
          }),
          breadcrumbSchema(site, [{ name: 'Home', url: '/' }], '/'),
        ]}
      />
      <RenderBlocks blocks={before} />
      {toc.length > 0 && (
        <nav aria-label="On this page" className="container mx-auto mt-8 px-4">
          <p className="text-sm font-semibold text-join-ink">On this page</p>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {toc.map((t) => (
              <li key={t.id}><a href={`#${t.id}`} className="text-join-orange-dark underline-offset-2 hover:underline">{t.label}</a></li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-join-mute">Last updated <time dateTime={String(hp.updatedAt || '').slice(0, 10)}>{formatDate(hp.updatedAt)}</time> by {site.name}</p>
        </nav>
      )}
      <div className="mt-10">
        <RenderBlocks blocks={after} />
      </div>
    </>
  )
}
