import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { CmsImage } from '@/components/cms/CmsImage'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { PageToc, tocFromBlocks } from '@/components/seo/PageToc'
import { PageSeo } from '@/components/seo/PageSeo'
import { cmsPageMetadata } from '@/lib/cms-meta'
import { getCmsPage } from '@/lib/cms-page'
import { formatDate } from '@/utilities/money'
import { getPayloadServer } from '@/utilities/payloadServer'

export const revalidate = 600

export const generateMetadata = (): Promise<Metadata> => cmsPageMetadata('posts', '/posts', 'Safari blog')

export default async function PostsPage() {
  const [page, payload] = await Promise.all([getCmsPage('posts'), getPayloadServer()])
  const posts = (await payload.find({ collection: 'posts', where: { _status: { equals: 'published' } }, limit: 60, depth: 1, sort: '-publishedAt', overrideAccess: true })).docs as any[]
  const title = page?.title || 'Safari blog'
  const crumbs = [{ name: 'Home', url: '/' }, { name: title, url: '/posts' }]
  return (
    <article>
      <PageSeo path="/posts" name={title} description={page?.seoExtras?.answerSummary} crumbs={crumbs} type="CollectionPage" />
      <Breadcrumbs items={crumbs} />
      <header className="container mx-auto px-4 pb-2 pt-6">
        <h1 className="font-heading text-3xl font-extrabold text-join-ink sm:text-4xl lg:text-5xl">{title}</h1>
        {page?.seoExtras?.answerSummary && <p id="page-answer" data-speakable className="mt-3 max-w-3xl text-lg font-medium text-join-mute">{page.seoExtras.answerSummary}</p>}
      </header>
      <PageToc items={tocFromBlocks(page?.layout)} updated={page?.updatedAt || new Date().toISOString()} by="JaeTravel" />
      <section aria-labelledby="posts-h" className="container mx-auto px-4 py-6">
        <h2 id="posts-h" className="sr-only">Latest articles</h2>
        {posts.length ? (
          <ul className="grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.id} className="group relative overflow-hidden rounded-2xl border border-join-line bg-white">
                <div className="h-44 overflow-hidden"><CmsImage media={p.heroImage} alt={p.title} sizes="(min-width:1024px) 380px, 50vw" width={760} height={352} className="h-full w-full object-cover" /></div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-bold text-join-ink"><Link href={`/posts/${p.slug}`} className="after:absolute after:inset-0 hover:text-join-orange-dark">{p.title}</Link></h3>
                  {p.publishedAt && <p className="mt-1 text-xs text-join-mute"><time dateTime={String(p.publishedAt).slice(0, 10)}>{formatDate(p.publishedAt)}</time></p>}
                </div>
              </li>
            ))}
          </ul>
        ) : <p className="text-join-mute">Articles are on the way.</p>}
      </section>
      <RenderBlocks blocks={page?.layout || []} pagePath="/posts" />
    </article>
  )
}
