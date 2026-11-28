import type { Metadata } from 'next'

import { RelatedPosts } from '@/blocks/RelatedPosts/Component'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import RichText from '@/components/RichText'

import type { Post } from '@/payload-types'

import { PostHero } from '@/heros/PostHero'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { StructuredData } from '@/components/seo/StructuredData'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { articleSchema, breadcrumbSchema } from '@/lib/seo/schema-enhanced'
import { getSite } from '@/lib/site'
import { buildMetadata } from '@/lib/seo/metadata'

export async function generateStaticParams() {
  try {
    const payload = await getPayload({ config: configPromise })
    const posts = await payload.find({
      collection: 'posts',
      draft: false,
      limit: 1000,
      overrideAccess: false,
      pagination: false,
      select: {
        slug: true,
      },
    })

    const params = posts.docs.map(({ slug }) => {
      return { slug }
    })

    return params
  } catch {
    return []
  }
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Post({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const url = '/posts/' + decodedSlug
  const post = await queryPostBySlug({ slug: decodedSlug })

  if (!post) return <PayloadRedirects url={url} />

  const site = await getSite()
  const heroImg = post.heroImage && typeof post.heroImage === 'object' ? post.heroImage : null
  const pageSchemas = [
    articleSchema(site, { path: url, headline: post.title, description: post.meta?.description || post.title, image: heroImg?.url || undefined, published: post.publishedAt || post.createdAt, modified: post.updatedAt }),
    breadcrumbSchema(site, [{ name: 'Home', url: '/' }, { name: 'Blog', url: '/posts' }, { name: post.title || 'Post', url }], url),
  ]

  return (
    <>
      <StructuredData schemas={pageSchemas} />
      <article className="pt-16 pb-16">
        <PageClient />

        <PayloadRedirects disableNotFound url={url} />

        {draft && <LivePreviewListener />}

        <Breadcrumbs items={[
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/posts' },
          { name: post.title || 'Post', url: url },
        ]} />

        <PostHero post={post} />

        <div className="flex flex-col items-center gap-4 pt-8">
          <div className="container">
            <RichText className="max-w-[48rem] mx-auto" data={post.content} enableGutter={false} />
            {post.relatedPosts && post.relatedPosts.length > 0 && (
              <RelatedPosts
                className="mt-12 max-w-[52rem] lg:grid lg:grid-cols-subgrid col-start-1 col-span-3 grid-rows-[2fr]"
                docs={post.relatedPosts.filter((post) => typeof post === 'object')}
              />
            )}
          </div>
        </div>
      </article>
    </>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const post = await queryPostBySlug({ slug: decodedSlug })

  const site = await getSite()
  if (!post) return { title: 'Post not found', robots: { index: false, follow: false } }
  const img = post.meta?.image && typeof post.meta.image === 'object' ? post.meta.image : post.heroImage && typeof post.heroImage === 'object' ? post.heroImage : null
  return buildMetadata(site, {
    title: post.meta?.title || `${post.title} | ${site.name}`,
    description: post.meta?.description || post.title,
    path: `/posts/${post.slug}`,
    type: 'article',
    published: post.publishedAt || post.createdAt,
    modified: post.updatedAt,
    image: img?.url ? { url: img.url, alt: img.alt || undefined, width: img.width || undefined, height: img.height || undefined } : null,
  })
}

const queryPostBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'posts',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
