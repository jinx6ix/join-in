import React from 'react'

import { Prose, Shell } from '../shared'

/** Question/answer pairs as a definition list: highly extractable by answer engines and voice assistants. */
export const ShortAnswersBlock: React.FC<any> = ({ heading, items, published }) => {
  if (published === false || !items?.length) return null
  return (
    <Shell id="quick-answers" heading={heading} tone="soft">
      <dl className="grid gap-4 md:grid-cols-2">
        {items.map((it: any, i: number) => (
          <div key={i} data-speakable className="rounded-2xl bg-white p-5">
            <dt className="font-heading text-base font-bold text-join-ink">{it.question}</dt>
            <dd className="mt-2 text-sm leading-relaxed"><Prose data={it.answer} /></dd>
          </div>
        ))}
      </dl>
    </Shell>
  )
}
