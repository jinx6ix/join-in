import Link from 'next/link'
import React from 'react'

import { Prose, Shell } from '../shared'

export const ComparisonTableBlock: React.FC<any> = ({ heading, introduction, columns, rows, conclusionHeading, conclusion, ctaLabel, ctaUrl, published }) => {
  if (published === false || !rows?.length) return null
  return (
    <Shell id="compare" heading={heading} intro={introduction}>
      <div className="overflow-x-auto rounded-2xl border border-join-line bg-white" tabIndex={0} role="region" aria-label={`${heading} comparison table`}>
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <caption className="sr-only">{heading}</caption>
          <thead>
            <tr className="bg-join-soft">
              {columns?.map((c: any, i: number) => (
                <th key={i} scope="col" className="px-4 py-3 font-heading font-bold text-join-ink">{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r: any, i: number) => (
              <tr key={i} className="border-t border-join-line align-top">
                <th scope="row" className="px-4 py-3 font-semibold text-join-ink">{r.feature}</th>
                {r.values?.map((v: any, j: number) => (
                  <td key={j} className="px-4 py-3 text-join-mute">{v.value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {conclusionHeading && <h3 id="compare-summary" className="mt-8 font-heading text-xl font-bold text-join-ink">{conclusionHeading}</h3>}
      <Prose data={conclusion} className="mt-2 max-w-3xl" />
      {ctaLabel && ctaUrl && (
        <Link href={ctaUrl} className="mt-5 inline-flex rounded-xl bg-join-orange px-6 py-3 font-semibold text-join-ink hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-join-blue">
          {ctaLabel}
        </Link>
      )}
    </Shell>
  )
}
