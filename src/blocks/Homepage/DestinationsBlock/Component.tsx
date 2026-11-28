import Link from 'next/link'
import React from 'react'
import { ArrowRight } from 'lucide-react'

import { CmsImage } from '@/components/cms/CmsImage'
import { StructuredData } from '@/components/seo/StructuredData'
import { itemListSchema } from '@/lib/seo/schema-enhanced'
import { getSite } from '@/lib/site'
import { getPayloadServer } from '@/utilities/payloadServer'
import { lexicalToText } from '@/utilities/lexical'

const dedupeBySlug = (docs: any[]) => Array.from(new Map(docs.map((d) => [d.slug, d])).values())

import { Shell } from '../shared'

export const DestinationsBlock: React.FC<any> = async ({ heading, introduction, destinationLimit = 4, ctaLabel, ctaUrl, published }) => {
  if (published === false) return null
  const [site, payload] = await Promise.all([getSite(), getPayloadServer()])
  const res = await payload.find({ collection: 'destinations', limit: destinationLimit, depth: 1, sort: 'name', overrideAccess: true })
  if (!res.docs.length) return null
  const docs = dedupeBySlug(res.docs as any[])
  return (
    <Shell id="destinations" heading={heading} intro={introduction}>
      <StructuredData schemas={[itemListSchema(site, '/', heading, docs.map((d) => ({ name: d.name, url: `/destinations/${d.slug}` })))]} />
      <ul className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {docs.map((d) => {
          const text = typeof d.description === 'string' ? d.description : lexicalToText(d.description)
          return (
            <li key={d.id} className="group relative overflow-hidden rounded-2xl border border-join-line bg-white">
              <div className="h-36 overflow-hidden">
                <CmsImage media={d.featuredImage} alt={`${d.name} safari destination in ${d.country || 'Kenya'}`} sizes="(min-width:1024px) 280px, 50vw" width={560} height={288} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-4">
                <h3 id={`destination-${d.slug}`} className="font-heading text-lg font-bold text-join-ink">
                  <Link href={`/destinations/${d.slug}`} className="after:absolute after:inset-0 hover:text-join-orange-dark focus-visible:outline-2 focus-visible:outline-join-blue">{d.name} safaris</Link>
                </h3>
                <p className="mt-1 line-clamp-3 text-sm text-join-mute">{text}</p>
              </div>
            </li>
          )
        })}
      </ul>
      {ctaLabel && ctaUrl && (
        <Link href={ctaUrl} className="mt-6 inline-flex items-center gap-2 font-semibold text-join-orange-dark hover:underline">
          {ctaLabel}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      )}
    </Shell>
  )
}
