import Link from 'next/link'
import React from 'react'

import { CmsImage } from '@/components/cms/CmsImage'
import { formatDate } from '@/utilities/money'
import { getPayloadServer } from '@/utilities/payloadServer'

import { Shell } from '../shared'

export const RelatedPostsBlock: React.FC<any> = async ({ heading, introduction, postLimit = 4, published }) => {
  if (published === false) return null
  const payload = await getPayloadServer()
  const res = await payload.find({ collection: 'posts', where: { _status: { equals: 'published' } }, limit: postLimit, depth: 1, sort: '-publishedAt' })
  const posts = res.docs as any[]
  if (!posts.length) return null
  return (
    <Shell id="guides" heading={heading} intro={introduction}>
      <ul className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {posts.map((p) => (
          <li key={p.id} className="group relative overflow-hidden rounded-2xl border border-join-line bg-white">
            <div className="h-32 overflow-hidden">
              <CmsImage media={p.heroImage} alt={p.title} sizes="(min-width:1024px) 280px, 50vw" width={560} height={256} className="h-full w-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-heading text-base font-bold text-join-ink">
                <Link href={`/posts/${p.slug}`} className="after:absolute after:inset-0 hover:text-join-orange-dark">{p.title}</Link>
              </h3>
              {p.publishedAt && <p className="mt-1 text-xs text-join-mute"><time dateTime={String(p.publishedAt).slice(0, 10)}>{formatDate(p.publishedAt)}</time></p>}
            </div>
          </li>
        ))}
      </ul>
    </Shell>
  )
}
