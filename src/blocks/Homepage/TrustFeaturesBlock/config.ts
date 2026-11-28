import type { Block } from 'payload'
import { link } from '@/fields/link'

export const TrustFeaturesBlock: Block = {
  slug: 'trustFeatures',
  interfaceName: 'TrustFeaturesBlock',
  labels: {
    singular: 'Trust Features',
    plural: 'Trust Features Sections',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'Travel with Confidence',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Section Heading',
      required: true,
      defaultValue: 'Travel with Confidence',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Trust Feature Items',
      required: true,
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
          required: true,
        },
        {
          name: 'icon',
          type: 'select',
          label: 'Icon Identifier',
          options: [
            { label: 'Shield Check', value: 'shieldCheck' },
            { label: 'Badge Check', value: 'badgeCheck' },
            { label: 'Headset', value: 'headset' },
            { label: 'Wallet', value: 'wallet' },
            { label: 'Credit Card', value: 'creditCard' },
            { label: 'Heart Handshake', value: 'heartHandshake' },
            { label: 'Check Circle', value: 'checkCircle' },
            { label: 'Circle Help', value: 'circleHelp' },
            { label: 'Star', value: 'star' },
            { label: 'Lock Keyhole', value: 'lockKeyhole' },
          ],
          defaultValue: 'shieldCheck',
        },
      ],
    },
    {
      name: 'ctaLabel',
      type: 'text',
      label: 'CTA Label',
      defaultValue: 'Book Your Join Tour Today',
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
