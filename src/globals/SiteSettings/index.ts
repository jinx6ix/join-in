import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      required: true,
      defaultValue: 'JaeTravel Expeditions',
    },
    {
      name: 'primaryDomain',
      type: 'text',
      required: true,
      defaultValue: 'https://joininsafaris.com',
    },
    {
      name: 'defaultCurrency',
      type: 'select',
      options: [
        { label: 'US Dollar', value: 'USD' },
        { label: 'Euro', value: 'EUR' },
        { label: 'Kenyan Shilling', value: 'KES' },
      ],
      defaultValue: 'USD',
    },
    {
      name: 'supportEmail',
      type: 'email',
    },
    {
      name: 'supportPhone',
      type: 'text',
    },
    {
      name: 'physicalAddress',
      type: 'text',
    },
    { name: 'logo', type: 'upload', relationTo: 'media', admin: { description: 'Square or horizontal logo (WebP/AVIF).' } },
    { name: 'tagline', type: 'text' },
    {
      name: 'timezone',
      type: 'text',
      defaultValue: 'Africa/Nairobi',
    },
  ],
}
