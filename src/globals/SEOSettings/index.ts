import type { GlobalConfig } from 'payload'

export const SEOSettings: GlobalConfig = {
  slug: 'seo-settings',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'defaultTitleTemplate', type: 'text' },
    { name: 'defaultDescription', type: 'textarea' },
    { name: 'defaultOgImage', type: 'relationship', relationTo: 'media' },
    {
      name: 'defaultTwitterCard',
      type: 'select',
      options: [
        { label: 'Summary', value: 'summary' },
        { label: 'Summary with large image', value: 'summary_large_image' },
      ],
      defaultValue: 'summary_large_image',
    },
    { name: 'robotsDefaults', type: 'text', defaultValue: 'index,follow' },
  ],
}
