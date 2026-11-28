import type { Block } from 'payload'
import { link } from '@/fields/link'

export const CTASectionBlock: Block = {
  slug: 'ctaSection',
  interfaceName: 'CTASectionBlock',
  labels: {
    singular: 'Final CTA Section',
    plural: 'Final CTA Sections',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'Final CTA',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Section Heading',
      required: true,
      defaultValue: 'Ready to Explore Kenya?',
    },
    {
      name: 'introduction',
      type: 'richText',
      label: 'Introduction',
      required: true,
    },
    {
      name: 'cta1Label',
      type: 'text',
      label: 'Primary CTA Label',
      defaultValue: 'Explore Join Tours',
    },
    {
      name: 'cta1Url',
      type: 'text',
      label: 'Primary CTA URL',
      defaultValue: '/join-tours',
    },
    {
      name: 'cta2Label',
      type: 'text',
      label: 'Secondary CTA Label',
      defaultValue: 'Explore Budget Tours',
    },
    {
      name: 'cta2Url',
      type: 'text',
      label: 'Secondary CTA URL',
      defaultValue: '/budget-tours',
    },
    {
      name: 'cta3Label',
      type: 'text',
      label: 'Tertiary CTA Label',
      defaultValue: 'Contact Our Team',
    },
    {
      name: 'cta3Url',
      type: 'text',
      label: 'Tertiary CTA URL',
      defaultValue: '/contact',
    },
    {
      name: 'published',
      type: 'checkbox',
      label: 'Publish Section',
      defaultValue: true,
    },
  ],
}
