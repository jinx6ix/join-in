import Link from 'next/link'
import React from 'react'
import { ArrowRight } from 'lucide-react'

import { CmsIcon } from '@/components/cms/CmsIcon'
import { StructuredData } from '@/components/seo/StructuredData'
import { TourCard } from '@/components/home/TourCard'
import { itemListSchema } from '@/lib/seo/schema-enhanced'
import { getSite } from '@/lib/site'
import { getTourCards } from '@/lib/tour-data'

export const FeaturedToursBlock: React.FC<any> = async ({
  anchorId = 'popular-tours',
  heading,
  introduction,
  tourLimit = 4,
  tourType = 'both',
  ctaLabel,
  ctaUrl,
  sidebar,
  published,
}) => {
  if (published === false) return null
  const [site, tours] = await Promise.all([getSite(), getTourCards({ kind: tourType, limit: tourLimit, featuredFirst: true })])
  const showSide = sidebar?.show !== false && sidebar?.items?.length

  return (
    <section id={anchorId} aria-labelledby={`${anchorId}-h`} className="container mx-auto px-4">
      <StructuredData schemas={[itemListSchema(site, '/', heading, tours.map((t) => ({ name: t.title, url: t.href })))]} />
      <h2 id={`${anchorId}-h`} className="font-heading text-2xl font-extrabold text-join-ink sm:text-3xl">{heading}</h2>
      {introduction && <p className="mt-2 max-w-3xl text-join-mute">{introduction}</p>}

      <div className={`mt-5 grid gap-6 ${showSide ? 'lg:grid-cols-[1fr_270px]' : ''}`}>
        {tours.length ? (
          <ul className="grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 xl:grid-cols-4">
            {tours.map((t, i) => (
              <li key={t.id}><TourCard tour={t} priority={i < 2} /></li>
            ))}
          </ul>
        ) : (
          <p className="rounded-xl border border-join-line bg-join-soft p-6 text-join-mute">Tours are being added. Please check back soon.</p>
        )}

        {showSide && (
          <aside aria-labelledby={`${anchorId}-trust`} className="self-start rounded-2xl bg-join-soft p-5">
            <h3 id={`${anchorId}-trust`} className="sr-only">{sidebar.heading}</h3>
            <ul className="grid list-none gap-4 p-0">
              {sidebar.items.map((it: any, i: number) => (
                <li key={i} className="flex items-center gap-3 text-sm font-semibold text-join-ink">
                  <CmsIcon name={it.icon} className="h-8 w-8 shrink-0 text-join-orange-dark" />
                  {it.title}
                </li>
              ))}
            </ul>
            {sidebar.ctaLabel && sidebar.ctaUrl && (
              <Link href={sidebar.ctaUrl} className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-join-orange px-4 py-3 text-center text-base font-semibold text-join-ink transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-join-blue">
                {sidebar.ctaLabel}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            )}
          </aside>
        )}
      </div>

      {ctaLabel && ctaUrl && (
        <p className="mt-6">
          <Link href={ctaUrl} className="inline-flex items-center gap-2 font-semibold text-join-orange-dark hover:underline">
            {ctaLabel}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </p>
      )}
    </section>
  )
}
