import type { Block } from 'payload'
import { link } from '@/fields/link'

export const HowItWorksBlock: Block = {
  slug: 'howItWorks',
  interfaceName: 'HowItWorksBlock',
  labels: {
    singular: 'How It Works Section',
    plural: 'How It Works Sections',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'How Join-in Safaris Work',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Section Heading',
      required: true,
      defaultValue: 'How Do Join-in Safaris Work?',
    },
    {
      name: 'introduction',
      type: 'richText',
      label: 'Introduction',
      required: true,
    },
    {
      name: 'stepsHeading',
      type: 'text',
      label: 'Steps Heading',
      defaultValue: 'How to Join a Safari',
    },
    {
      name: 'steps',
      type: 'array',
      label: 'Steps',
      required: true,
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Step Title',
          required: true,
        },
        {
          name: 'description',
          type: 'richText',
          label: 'Step Description',
          required: true,
        },
        {
          name: 'stepNumber',
          type: 'number',
          label: 'Step Number',
          required: true,
        },
      ],
    },
    {
      name: 'closingParagraph',
      type: 'richText',
      label: 'Closing Paragraph',
      required: true,
    },
    {
      name: 'ctaLabel',
      type: 'text',
      label: 'CTA Label',
      defaultValue: 'Browse Join-in Safaris',
    },
    {
      name: 'ctaUrl',
      type: 'text',
      label: 'CTA URL',
      defaultValue: '/join-tours',
    },
    {
      name: 'published',
      type: 'checkbox',
      label: 'Publish Section',
      defaultValue: true,
    },
  ],
}
