import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { HeroBlock } from '@/blocks/Homepage/HeroBlock/Component'
import { SearchBlock } from '@/blocks/Homepage/SearchBlock/Component'
import { BenefitsBlock } from '@/blocks/Homepage/BenefitsBlock/Component'
import { FeaturedToursBlock } from '@/blocks/Homepage/FeaturedToursBlock/Component'
import { TrustFeaturesBlock } from '@/blocks/Homepage/TrustFeaturesBlock/Component'
import { HowItWorksBlock } from '@/blocks/Homepage/HowItWorksBlock/Component'
import { ComparisonTableBlock } from '@/blocks/Homepage/ComparisonTableBlock/Component'
import { DestinationsBlock } from '@/blocks/Homepage/DestinationsBlock/Component'
import { UpcomingDeparturesBlock } from '@/blocks/Homepage/UpcomingDeparturesBlock/Component'
import { FAQBlock } from '@/blocks/Homepage/FAQBlock/Component'
import { ShortAnswersBlock } from '@/blocks/Homepage/ShortAnswersBlock/Component'
import { RelatedPostsBlock } from '@/blocks/Homepage/RelatedPostsBlock/Component'
import { CTASectionBlock } from '@/blocks/Homepage/CTASectionBlock/Component'
import { RichContentBlock } from '@/blocks/Homepage/RichContentBlock/Component'
import { NewsletterBlock } from '@/blocks/Homepage/NewsletterBlock/Component'

const blockComponents = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  hero: HeroBlock,
  search: SearchBlock,
  benefits: BenefitsBlock,
  featuredTours: FeaturedToursBlock,
  trustFeatures: TrustFeaturesBlock,
  howItWorks: HowItWorksBlock,
  comparisonTable: ComparisonTableBlock,
  destinations: DestinationsBlock,
  upcomingDepartures: UpcomingDeparturesBlock,
  faq: FAQBlock,
  shortAnswers: ShortAnswersBlock,
  relatedPosts: RelatedPostsBlock,
  ctaSection: CTASectionBlock,
  newsletter: NewsletterBlock,
  richContent: RichContentBlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
  pagePath?: string
}> = (props) => {
  const { blocks, pagePath } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <div className="my-10 md:my-14" key={index}>
                  <Block {...block} pagePath={pagePath} disableInnerContainer />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
