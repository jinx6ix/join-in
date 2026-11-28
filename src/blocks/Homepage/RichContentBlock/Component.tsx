import React from 'react'

import RichText from '@/components/RichText'
import { CmsImage } from '@/components/cms/CmsImage'

export const RichContentBlock: React.FC<any> = ({ anchorId, heading, headingLevel = 'h2', lead, body, image, imagePosition = 'right', published }) => {
  if (published === false) return null
  const H = headingLevel === 'h3' ? 'h3' : 'h2'
  const id = anchorId || String(heading).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const hasImage = image && typeof image === 'object' && image.url
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="container mx-auto px-4 py-4">
      <div className={hasImage ? 'grid items-center gap-10 lg:grid-cols-2' : 'max-w-3xl'}>
        <div className={imagePosition === 'left' && hasImage ? 'lg:order-2' : ''}>
          <H id={`${id}-h`} className="font-heading text-2xl font-bold leading-tight text-brand-charcoal sm:text-3xl">
            {heading}
          </H>
          {lead && (
            <p data-speakable className="mt-3 text-lg font-medium leading-relaxed text-join-mute">
              {lead}
            </p>
          )}
          <div className="mt-4 text-base leading-relaxed text-join-mute">
            <RichText data={body} enableGutter={false} enableProse />
          </div>
        </div>
        {hasImage && (
          <div className={imagePosition === 'left' ? 'lg:order-1' : ''}>
            <CmsImage media={image} sizes="(min-width:1024px) 560px, 100vw" className="h-auto w-full rounded-2xl object-cover" />
          </div>
        )}
      </div>
    </section>
  )
}
