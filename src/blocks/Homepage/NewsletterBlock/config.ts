import type { Block } from 'payload'
import { link } from '@/fields/link'

export const NewsletterBlock: Block = {
  slug: 'newsletter',
  interfaceName: 'NewsletterBlock',
  labels: {
    singular: 'Newsletter Signup',
    plural: 'Newsletter Signup Sections',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'Newsletter',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Section Heading',
      required: true,
      defaultValue: 'Get Safari Inspiration & Travel Updates',
    },
    {
      name: 'introduction',
      type: 'richText',
      label: 'Introduction',
      required: true,
    },
    {
      name: 'buttonLabel',
      type: 'text',
      label: 'Subscribe Button Label',
      defaultValue: 'Subscribe',
    },
    {
      name: 'published',
      type: 'checkbox',
      label: 'Publish Section',
      defaultValue: true,
    },
  ],
}
