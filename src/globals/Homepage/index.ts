import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import {
  HeroBlock,
  SearchBlock,
  BenefitsBlock,
  FeaturedToursBlock,
  TrustFeaturesBlock,
  HowItWorksBlock,
  ComparisonTableBlock,
  DestinationsBlock,
  UpcomingDeparturesBlock,
  FAQBlock,
  ShortAnswersBlock,
  RelatedPostsBlock,
  CTASectionBlock,
  NewsletterBlock,
  RichContentBlock,
} from '@/blocks/Homepage'
import { seoExtras } from '@/fields/seo'
import { revalidateHomepage } from './hooks/revalidateHomepage'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateHomepage],
  },
  fields: [
    {
      name: 'hero',
      type: 'group',
      label: 'Hero',
      fields: [
        {
          name: 'label',
          type: 'text',
          defaultValue: 'Join In  Travel Together  Save More',
        },
        {
          name: 'headline',
          type: 'text',
          required: true,
          defaultValue: 'Join in & Budget Tours',
        },
        {
          name: 'subHeadline',
          type: 'text',
          required: true,
          defaultValue: 'Explore More. Spend Less.',
        },
        {
          name: 'supportingText',
          type: 'textarea',
          defaultValue:
            'Travel together on our affordable join-in tours and budget safaris across Kenya and East Africa.',
        },
        {
          name: 'backgroundImage',
          type: 'relationship',
          relationTo: 'media',
        },
        {
          name: 'cta1Label',
          type: 'text',
          defaultValue: 'Explore Join Tours',
        },
        {
          name: 'cta1Url',
          type: 'text',
          defaultValue: '/join-tours',
        },
        {
          name: 'cta2Label',
          type: 'text',
          defaultValue: 'Explore Budget Tours',
        },
        {
          name: 'cta2Url',
          type: 'text',
          defaultValue: '/budget-tours',
        },
        {
          name: 'features',
          type: 'array',
          fields: [
            { name: 'title', type: 'text' },
            { name: 'subtitle', type: 'text' },
          ],
        },
      ],
    },
    {
      name: 'reviewBadge',
      type: 'group',
      label: 'Review badge',
      fields: [
        { name: 'rating', type: 'number', min: 1, max: 5 },
        { name: 'count', type: 'text' },
        { name: 'claim', type: 'text' },
        { name: 'sourceVerified', type: 'checkbox', defaultValue: false },
      ],
    },
    {
      name: 'searchPlaceholder',
      type: 'text',
      defaultValue: 'Search tours',
    },
    seoExtras,
    {
      name: 'seo',
      type: 'group',
      label: 'Search listing',
      fields: [
        { name: 'title', type: 'text', admin: { description: '30–60 characters. Include the focus keyword.' } },
        { name: 'description', type: 'textarea', admin: { description: '120–160 characters.' } },
        { name: 'ogImage', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'layout',
      type: 'blocks',
      label: 'Page Layout Blocks',
      blocks: [
        HeroBlock,
        SearchBlock,
        BenefitsBlock,
        FeaturedToursBlock,
        TrustFeaturesBlock,
        HowItWorksBlock,
        ComparisonTableBlock,
        DestinationsBlock,
        UpcomingDeparturesBlock,
        FAQBlock,
        ShortAnswersBlock,
        RelatedPostsBlock,
        CTASectionBlock,
        NewsletterBlock,
        RichContentBlock,
      ],
      defaultValue: [
        {
          blockType: 'hero',
          eyebrow: 'JOIN IN  TRAVEL TOGETHER  SAVE MORE',
          headline: 'Join in & Budget Safaris',
          headlineHighlight: 'Explore More. Spend Less.',
          supportingText:
            'Travel together on our affordable join-in tours and budget safaris across Kenya and East Africa.',
          cta1Label: 'Explore Join Tours',
          cta1Url: '/join-tours',
          cta2Label: 'Explore Budget Tours',
          cta2Url: '/budget-tours',
          published: true,
        },
      ],
    },
  ],
}
