import type { Block } from 'payload'
import { link } from '@/fields/link'

export const DestinationsBlock: Block = {
  slug: 'destinations',
  interfaceName: 'DestinationsBlock',
  labels: {
    singular: 'Safari Destinations',
    plural: 'Safari Destinations Sections',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'Explore Destinations',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Section Heading',
      required: true,
      defaultValue: 'Explore Kenya\'s Most Popular Safari Destinations',
    },
    {
      name: 'introduction',
      type: 'richText',
      label: 'Introduction',
      required: true,
    },
    {
      name: 'destinationLimit',
      type: 'number',
      label: 'Number of Destinations to Display',
      defaultValue: 4,
      min: 1,
      max: 12,
    },
    {
      name: 'ctaLabel',
      type: 'text',
      label: 'View All CTA Label',
      defaultValue: 'Explore All Destinations',
    },
    {
      name: 'ctaUrl',
      type: 'text',
      label: 'View All CTA URL',
      defaultValue: '/destinations',
    },
    {
      name: 'published',
      type: 'checkbox',
      label: 'Publish Section',
      defaultValue: true,
    },
  ],
}
