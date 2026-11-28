import Link from 'next/link'
import React from 'react'

import { CmsIcon } from '@/components/cms/CmsIcon'

import { Shell } from '../shared'

export const TrustFeaturesBlock: React.FC<any> = ({ heading, items, ctaLabel, ctaUrl, published }) => {
  if (published === false || !items?.length) return null
  return (
    <Shell id="trust" heading={heading} tone="soft">
      <ul className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((t: any, i: number) => (
          <li key={i} className="rounded-2xl bg-white p-5">
            <CmsIcon name={t.icon} className="h-8 w-8 text-join-orange-dark" />
            <h3 id={`trust-${i + 1}`} className="mt-3 font-heading text-base font-bold text-join-ink">{t.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-join-mute">{t.description}</p>
          </li>
        ))}
      </ul>
      {ctaLabel && ctaUrl && (
        <Link href={ctaUrl} className="mt-6 inline-flex rounded-xl bg-join-orange px-6 py-3 font-semibold text-join-ink hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-join-blue">
          {ctaLabel}
        </Link>
      )}
    </Shell>
  )
}
