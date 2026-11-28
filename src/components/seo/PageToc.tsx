import React from 'react'

import { formatDate } from '@/utilities/money'

export function tocFromBlocks(blocks: any[] = []) {
  const out: { id: string; label: string }[] = []
  const slug = (t: string) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  for (const b of blocks) {
    if (b.published === false) continue
    if (b.blockType === 'richContent' && b.showInContents !== false) out.push({ id: b.anchorId || slug(b.heading), label: b.heading })
    else if (b.blockType === 'featuredTours') out.push({ id: b.anchorId || 'popular-tours', label: b.heading })
    else if (b.blockType === 'howItWorks') out.push({ id: 'how-it-works', label: b.heading })
    else if (b.blockType === 'comparisonTable') out.push({ id: 'compare', label: b.heading })
    else if (b.blockType === 'destinations') out.push({ id: 'destinations', label: b.heading })
    else if (b.blockType === 'upcomingDepartures') out.push({ id: 'departures', label: b.heading })
    else if (b.blockType === 'shortAnswers') out.push({ id: 'quick-answers', label: b.heading })
    else if (b.blockType === 'faq') out.push({ id: 'faq', label: b.heading })
  }
  return out
}

/** "On this page" anchors plus a visible last-updated date. Helps crawlers, readers and answer engines jump to sections. */
export function PageToc({ items, updated, by }: { items: { id: string; label: string }[]; updated?: string; by?: string }) {
  if (!items.length && !updated) return null
  return (
    <nav aria-label="On this page" className="container mx-auto mt-4 px-4">
      {items.length > 0 && (
        <>
          <p className="text-sm font-semibold text-join-ink">On this page</p>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {items.map((t) => <li key={t.id}><a href={`#${t.id}`} className="text-join-orange-dark underline-offset-2 hover:underline">{t.label}</a></li>)}
          </ul>
        </>
      )}
      {updated && <p className="mt-2 text-xs text-join-mute">Last updated <time dateTime={String(updated).slice(0, 10)}>{formatDate(updated)}</time>{by ? ` by ${by}` : ''}</p>}
    </nav>
  )
}
