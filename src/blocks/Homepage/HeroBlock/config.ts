import type { Block } from 'payload'

import { ICON_OPTIONS } from '@/components/cms/CmsIcon'

export const HeroBlock: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: 'Hero Section', plural: 'Hero Sections' },
  fields: [
    { name: 'eyebrow', type: 'text', label: 'Pill label' },
    { name: 'headline', type: 'text', label: 'Main heading (H1)', required: true },
    { name: 'headlineHighlight', type: 'text', label: 'Orange second line of the H1' },
    { name: 'supportingText', type: 'textarea', label: 'Answer paragraph', required: true, admin: { description: 'Plain 1–2 sentences. Read aloud by voice assistants.' } },
    { name: 'backgroundImage', type: 'upload', relationTo: 'media', label: 'Hero photo (WebP/AVIF, 1920×800 or wider)' },
    { name: 'mobileImage', type: 'upload', relationTo: 'media', label: 'Mobile hero photo (optional)' },
    { name: 'imageAlt', type: 'text', label: 'Hero image alt text' },
    {
      name: 'heroImages',
      type: 'array',
      label: 'Hero slider images (slideshow; overrides single hero photo above)',
      minRows: 1,
      maxRows: 6,
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', label: 'Slide image', required: true },
        { name: 'alt', type: 'text', label: 'Slide alt text' },
      ],
    },
    { name: 'cta1Label', type: 'text' },
    { name: 'cta1Url', type: 'text' },
    { name: 'cta2Label', type: 'text' },
    { name: 'cta2Url', type: 'text' },
    {
      name: 'perks',
      type: 'array',
      label: 'Three benefit icons under the paragraph',
      maxRows: 4,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'subtitle', type: 'text' },
        { name: 'icon', type: 'select', options: ICON_OPTIONS, defaultValue: 'users' },
      ],
    },
    {
      name: 'reviewBadge',
      type: 'group',
      label: 'Review badge (dark circle)',
      fields: [
        { name: 'show', type: 'checkbox', defaultValue: true },
        { name: 'rating', type: 'number', min: 1, max: 5 },
        { name: 'count', type: 'text', admin: { description: 'e.g. 723+' } },
        { name: 'claim', type: 'text' },
      ],
    },
    {
      name: 'search',
      type: 'group',
      label: 'Search bar labels',
      fields: [
        { name: 'destinationLabel', type: 'text' },
        { name: 'anyDestination', type: 'text' },
        { name: 'dateLabel', type: 'text' },
        { name: 'travellersLabel', type: 'text' },
        { name: 'buttonLabel', type: 'text' },
        { name: 'action', type: 'text', admin: { description: 'Results page path, e.g. /join-tours' } },
      ],
    },
    { name: 'published', type: 'checkbox', defaultValue: true },
  ],
}
