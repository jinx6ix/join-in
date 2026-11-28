import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { PageToc, tocFromBlocks } from '@/components/seo/PageToc'
import { StructuredData } from '@/components/seo/StructuredData'
import { keywordsOf } from '@/fields/seo'
import { RenderHero } from '@/heros/RenderHero'
import { getCmsPage } from '@/lib/cms-page'
import { buildMetadata } from '@/lib/seo/metadata'
import { breadcrumbSchema, webPageSchema } from '@/lib/seo/schema-enhanced'
import { getSite } from '@/lib/site'
import { formatDate } from '@/utilities/money'

export const revalidate = 300

type Args = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const [site, page] = await Promise.all([getSite(), getCmsPage(decodeURIComponent(slug))])
  if (!page) return { title: 'Page not found', robots: { index: false, follow: false } }
  const img = page.meta?.image && typeof page.meta.image === 'object' ? page.meta.image : null
  return buildMetadata(site, {
    title: page.meta?.title || `${page.title} | ${site.name}`,
    description: page.meta?.description || page.seoExtras?.answerSummary || site.description,
    path: `/${page.slug}`,
    keywords: keywordsOf(page),
    modified: page.updatedAt,
    published: page.publishedAt,
    image: img ? { url: img.url, alt: img.alt, width: img.width, height: img.height } : null,
  })
}

export default async function Page({ params }: Args) {
  const { slug } = await params
  const decoded = decodeURIComponent(slug)
  const [site, page] = await Promise.all([getSite(), getCmsPage(decoded)])
  if (!page) notFound()
  const path = `/${page.slug}`
  const crumbs = [{ name: 'Home', url: '/' }, { name: page.title as string, url: path }]
  const hasHero = page.hero?.type && page.hero.type !== 'none'

  return (
    <article>
      <StructuredData
        schemas={[
          webPageSchema(site, {
            path,
            name: page.title,
            description: page.meta?.description || page.seoExtras?.answerSummary,
            keywords: keywordsOf(page),
            published: page.publishedAt || page.createdAt,
            modified: page.updatedAt,
            type: page.slug === 'contact' ? 'ContactPage' : page.slug === 'about' ? 'AboutPage' : 'WebPage',
          }),
          breadcrumbSchema(site, crumbs, path),
        ]}
      />
      <Breadcrumbs items={crumbs} />
      {hasHero ? (
        <RenderHero {...page.hero} />
      ) : (
        <header className="container mx-auto px-4 pb-4 pt-6">
          <h1 className="font-heading text-3xl font-extrabold leading-tight text-join-ink sm:text-4xl">{page.title}</h1>
          {page.seoExtras?.answerSummary && (
            <p id="page-answer" data-speakable className="mt-3 max-w-3xl text-lg font-medium leading-relaxed text-join-mute">
              {page.seoExtras.answerSummary}
            </p>
          )}
        </header>
      )}
      <PageToc items={tocFromBlocks(page.layout)} updated={page.updatedAt} by={site.name} />
      <div className="mt-8"><RenderBlocks blocks={page.layout} pagePath={path} /></div>
    </article>
  )
}
