import type { Block } from 'payload'
import { link } from '@/fields/link'

export const RelatedPostsBlock: Block = {
  slug: 'relatedPosts',
  interfaceName: 'RelatedPostsBlock',
  labels: {
    singular: 'Travel Guides',
    plural: 'Travel Guides Sections',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'Safari Planning Guides',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Section Heading',
      required: true,
      defaultValue: 'Safari Planning Guides & Travel Tips',
    },
    {
      name: 'introduction',
      type: 'richText',
      label: 'Introduction',
    },
    {
      name: 'postLimit',
      type: 'number',
      label: 'Number of Posts to Display',
      defaultValue: 4,
      min: 1,
      max: 12,
    },
    {
      name: 'published',
      type: 'checkbox',
      label: 'Publish Section',
      defaultValue: true,
    },
  ],
}
