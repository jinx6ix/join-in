import type { Block } from 'payload'
import { link } from '@/fields/link'

export const ComparisonTableBlock: Block = {
  slug: 'comparisonTable',
  interfaceName: 'ComparisonTableBlock',
  labels: {
    singular: 'Comparison Table',
    plural: 'Comparison Tables',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'Join-in vs Private Safari',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Section Heading',
      required: true,
      defaultValue: 'Join-in Safari vs Private Safari: What\'s the Difference?',
    },
    {
      name: 'introduction',
      type: 'richText',
      label: 'Introduction',
      required: true,
    },
    {
      name: 'columns',
      type: 'array',
      label: 'Table Columns',
      required: true,
      fields: [
        { name: 'label', type: 'text', label: 'Column Label', required: true },
      ],
      defaultValue: [
        { label: 'Feature' },
        { label: 'Join-in Safari' },
        { label: 'Private Safari' },
      ],
    },
    {
      name: 'rows',
      type: 'array',
      label: 'Table Rows',
      required: true,
      fields: [
        {
          name: 'feature',
          type: 'text',
          label: 'Feature Name',
          required: true,
        },
        {
          name: 'values',
          type: 'array',
          label: 'Column Values',
          required: true,
          fields: [
            { name: 'value', type: 'text', label: 'Value', required: true },
          ],
        },
      ],
    },
    {
      name: 'conclusionHeading',
      type: 'text',
      label: 'Conclusion Heading',
      defaultValue: 'Which Safari Should You Choose?',
    },
    {
      name: 'conclusion',
      type: 'richText',
      label: 'Conclusion',
      required: true,
    },
    {
      name: 'ctaLabel',
      type: 'text',
      label: 'CTA Label',
      defaultValue: 'Explore Safari Options',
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
