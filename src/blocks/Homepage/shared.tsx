import React from 'react'

import RichText from '@/components/RichText'

export function Shell({ id, heading, intro, tone = 'white', children, introText }: { id?: string; heading?: string; intro?: any; introText?: string; tone?: 'white' | 'soft'; children?: React.ReactNode }) {
  const hid = id ? `${id}-h` : undefined
  const inner = (
    <div className="container mx-auto px-4 py-2">
      {heading && (
        <h2 id={hid} className="font-heading text-2xl font-extrabold leading-tight text-join-ink sm:text-3xl">
          {heading}
        </h2>
      )}
      {introText && <p data-speakable className="mt-3 max-w-3xl text-lg leading-relaxed text-join-mute">{introText}</p>}
      {intro && (
        <div className="mt-3 max-w-3xl text-base leading-relaxed text-join-mute">
          <RichText data={intro} enableGutter={false} enableProse={false} className="space-y-3" />
        </div>
      )}
      <div className={heading || intro ? 'mt-6' : ''}>{children}</div>
    </div>
  )
  return (
    <section id={id} aria-labelledby={hid} className={tone === 'soft' ? 'bg-join-soft py-10 md:py-12' : ''}>
      {inner}
    </section>
  )
}

export const Prose: React.FC<{ data: any; className?: string }> = ({ data, className }) =>
  data ? <RichText data={data} enableGutter={false} enableProse={false} className={`space-y-3 text-join-mute ${className || ''}`} /> : null
