import type { Block } from 'payload'
import { link } from '@/fields/link'

export const BenefitsBlock: Block = {
  slug: 'benefits',
  interfaceName: 'BenefitsBlock',
  labels: {
    singular: 'Benefits Bar',
    plural: 'Benefits Bars',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'Why Book With Us',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Benefit Items',
      required: true,
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          required: true,
        },
        {
          name: 'subtitle',
          type: 'text',
          label: 'Subtitle',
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
        {
          name: 'link',
          type: 'relationship',
          label: 'Optional Link',
          relationTo: ['pages', 'join-in-tours', 'budget-tours', 'destinations'],
        },
      ],
    },
    {
      name: 'published',
      type: 'checkbox',
      label: 'Publish Section',
      defaultValue: true,
    },
  ],
}
