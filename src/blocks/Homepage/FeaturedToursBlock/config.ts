import type { Block } from 'payload'

import { ICON_OPTIONS } from '@/components/cms/CmsIcon'

export const FeaturedToursBlock: Block = {
  slug: 'featuredTours',
  interfaceName: 'FeaturedToursBlock',
  labels: { singular: 'Popular Tours + Trust Panel', plural: 'Popular Tours Sections' },
  fields: [
    { name: 'anchorId', type: 'text', defaultValue: 'popular-tours' },
    { name: 'heading', type: 'text', required: true },
    { name: 'introduction', type: 'textarea' },
    { name: 'tourLimit', type: 'number', defaultValue: 4, min: 1, max: 8 },
    {
      name: 'tourType',
      type: 'select',
      defaultValue: 'both',
      options: [
        { label: 'Join-in tours', value: 'join-in' },
        { label: 'Budget tours', value: 'budget' },
        { label: 'Both', value: 'both' },
      ],
    },
    { name: 'ctaLabel', type: 'text' },
    { name: 'ctaUrl', type: 'text' },
    {
      name: 'sidebar',
      type: 'group',
      label: 'Right-hand trust panel',
      fields: [
        { name: 'show', type: 'checkbox', defaultValue: true },
        { name: 'heading', type: 'text' },
        {
          name: 'items',
          type: 'array',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'icon', type: 'select', options: ICON_OPTIONS, defaultValue: 'shieldCheck' },
          ],
        },
        { name: 'ctaLabel', type: 'text' },
        { name: 'ctaUrl', type: 'text' },
      ],
    },
    { name: 'published', type: 'checkbox', defaultValue: true },
  ],
}
