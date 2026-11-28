import Link from 'next/link'
import React from 'react'

import { StructuredData } from '@/components/seo/StructuredData'
import { howToSchema } from '@/lib/seo/schema-enhanced'
import { getSite } from '@/lib/site'
import { lexicalToText } from '@/utilities/lexical'

import { Prose, Shell } from '../shared'

export const HowItWorksBlock: React.FC<any> = async ({ heading, introduction, stepsHeading, steps, closingParagraph, ctaLabel, ctaUrl, published }) => {
  if (published === false || !steps?.length) return null
  const site = await getSite()
  const ordered = [...steps].sort((a, b) => (a.stepNumber || 0) - (b.stepNumber || 0))
  return (
    <Shell id="how-it-works" heading={heading} intro={introduction} tone="soft">
      <StructuredData schemas={[howToSchema(site, '/', stepsHeading || heading, ordered.map((s: any) => ({ title: s.title, text: lexicalToText(s.description) })))]} />
      {stepsHeading && <h3 id="how-it-works-steps" className="font-heading text-xl font-bold text-join-ink">{stepsHeading}</h3>}
      <ol className="mt-4 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {ordered.map((s: any, i: number) => (
          <li key={i} className="relative rounded-2xl bg-white p-5 pt-14">
            <span aria-hidden="true" className="absolute left-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-join-orange font-bold text-join-ink">{s.stepNumber || i + 1}</span>
            <h4 id={`step-${i + 1}`} className="font-heading text-base font-bold text-join-ink">{s.title}</h4>
            <Prose data={s.description} className="mt-1 text-sm" />
          </li>
        ))}
      </ol>
      <Prose data={closingParagraph} className="mt-6 max-w-3xl" />
      {ctaLabel && ctaUrl && (
        <Link href={ctaUrl} className="mt-5 inline-flex rounded-xl bg-join-orange px-6 py-3 font-semibold text-join-ink hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-join-blue">
          {ctaLabel}
        </Link>
      )}
    </Shell>
  )
}
