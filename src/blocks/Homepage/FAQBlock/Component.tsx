import React from 'react'

import { StructuredData } from '@/components/seo/StructuredData'
import { faqPageSchema } from '@/lib/seo/schema-enhanced'
import { getSite } from '@/lib/site'
import { lexicalToText } from '@/utilities/lexical'
import { getPayloadServer } from '@/utilities/payloadServer'

import { Prose, Shell } from '../shared'

export const FAQBlock: React.FC<any> = async ({ heading, introduction, faqLimit = 6, category = 'all', published, pagePath = '/' }) => {
  if (published === false) return null
  const [site, payload] = await Promise.all([getSite(), getPayloadServer()])
  const and: any[] = [{ published: { equals: true } }]
  if (category && category !== 'all') and.push({ category: { equals: category } })
  const res = await payload.find({ collection: 'faqs', where: { and }, sort: 'sortOrder', limit: faqLimit, depth: 0, overrideAccess: true })
  const faqs = res.docs as any[]
  if (!faqs.length) return null
  return (
    <Shell id="faq" heading={heading} intro={introduction}>
      <StructuredData schemas={[faqPageSchema(site, pagePath, faqs.map((f) => ({ question: f.question, answer: lexicalToText(f.answer) })))]} />
      <div className="grid max-w-4xl gap-3">
        {faqs.map((f, i) => (
          <div key={f.id} className="rounded-2xl border border-join-line bg-white p-5">
            <h3 id={`faq-${i + 1}`} className="font-heading text-base font-bold text-join-ink">{f.question}</h3>
            <div data-speakable className="mt-2 text-sm leading-relaxed text-join-mute"><Prose data={f.answer} /></div>
          </div>
        ))}
      </div>
    </Shell>
  )
}
