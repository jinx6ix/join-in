import { noindexMetadata } from '@/lib/cms-meta'
import type { Metadata } from 'next/types'

import { CollectionArchive } from '@/components/CollectionArchive'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import { Search } from '@/search/Component'
import PageClient from './page.client'
import { CardPostData } from '@/components/Card'
import { PageSeo } from '@/components/seo/PageSeo'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { SEOContentSection } from '@/components/seo/SEOContentSection'

type Args = {
  searchParams: Promise<{
    q: string
  }>
}
export default async function Page({ searchParams: searchParamsPromise }: Args) {
  const { q: query } = await searchParamsPromise
  const payload = await getPayload({ config: configPromise })

  const posts = await payload.find({
    collection: 'search',
    depth: 1,
    limit: 12,
    select: {
      title: true,
      slug: true,
      categories: true,
      meta: true,
    },
    pagination: false,
    ...(query
      ? {
          where: {
            or: [
              {
                title: {
                  like: query,
                },
              },
              {
                'meta.description': {
                  like: query,
                },
              },
              {
                'meta.title': {
                  like: query,
                },
              },
              {
                slug: {
                  like: query,
                },
              },
            ],
          },
        }
      : {}),
  })


  return (
    <>
      <PageSeo path={'/search'} name={'Search | JaeTravel Expeditions'} description={'Search for safari tours, destinations, and blog content on JaeTravel Expeditions. Find join-in and budget safari information.'} crumbs={[{ name: 'Home', url: '/' }, { name: 'Search', url: '/search' }]} />
      <div className="pt-24 sm:pt-32 pb-24 sm:pb-32">
        <PageClient />
        <div className="container mb-16 sm:mb-20">
          <div className="prose dark:prose-invert max-w-none text-center">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-brand-charcoal leading-tight mb-6">
              Search
            </h1>
            <div className="max-w-[50rem] mx-auto">
              <Search />
            </div>
          </div>
        </div>

        <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Search', url: '/search' }]} />

        {query && (
          <SEOContentSection
            heading={`Search Results for "${query}"`}
            paragraphs={[
              `Search results for safari tours, destinations, and content matching "${query}".`,
              'Browse join-in and budget safari tours, destination guides, and travel advice from JaeTravel Expeditions.',
            ]}
          />
        )}

        {posts.totalDocs > 0 ? (
          <CollectionArchive posts={posts.docs as CardPostData[]} />
        ) : (
          <div className="container">
            <div className="text-center py-20 text-brand-muted">
              <p>No results found.</p>
            </div>
          </div>
        )}
      </div>
      </>

  )
}

export const generateMetadata = () => noindexMetadata('Search', '/search')
