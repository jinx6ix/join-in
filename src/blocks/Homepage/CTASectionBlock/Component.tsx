import Link from 'next/link'
import React from 'react'
import { Mail, Phone } from 'lucide-react'

import { getSite } from '@/lib/site'

import { Prose } from '../shared'

export const CTASectionBlock: React.FC<any> = async ({ heading, introduction, cta1Label, cta1Url, cta2Label, cta2Url, cta3Label, cta3Url, published }) => {
  if (published === false) return null
  const site = await getSite()
  return (
    <section id="book" aria-labelledby="book-h" className="bg-[#1c1a17] py-12 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 id="book-h" className="font-heading text-2xl font-extrabold sm:text-3xl">{heading}</h2>
        <div className="mx-auto mt-3 max-w-2xl text-white/85"><Prose data={introduction} className="!text-white/85" /></div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {cta1Label && cta1Url && <Link href={cta1Url} className="rounded-xl bg-join-orange px-6 py-3 font-semibold text-join-ink hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{cta1Label}</Link>}
          {cta2Label && cta2Url && <Link href={cta2Url} className="rounded-xl border-2 border-white px-6 py-3 font-semibold text-white hover:bg-white hover:text-join-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{cta2Label}</Link>}
          {cta3Label && cta3Url && <Link href={cta3Url} className="rounded-xl px-6 py-3 font-semibold text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{cta3Label}</Link>}
        </div>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/90">
          {site.phone && <a href={site.phoneHref} className="inline-flex items-center gap-2 hover:underline"><Phone aria-hidden="true" className="h-4 w-4" />{site.phone}</a>}
          {site.email && <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:underline"><Mail aria-hidden="true" className="h-4 w-4" />{site.email}</a>}
        </p>
      </div>
    </section>
  )
}
