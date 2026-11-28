import React from 'react'

import { CmsIcon } from '@/components/cms/CmsIcon'

import { Shell } from '../shared'

export const BenefitsBlock: React.FC<any> = ({ label, items, published }) => {
  if (published === false || !items?.length) return null
  return (
    <Shell id="benefits" heading={label}>
      <ul className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((b: any, i: number) => (
          <li key={i} className="flex gap-4 rounded-2xl border border-join-line bg-white p-5">
            <CmsIcon name={b.icon} className="h-8 w-8 shrink-0 text-join-orange-dark" />
            <div>
              <h3 id={`benefit-${i + 1}`} className="font-heading text-base font-bold text-join-ink">{b.title}</h3>
              {b.subtitle && <p className="mt-1 text-sm leading-relaxed text-join-mute">{b.subtitle}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Shell>
  )
}
