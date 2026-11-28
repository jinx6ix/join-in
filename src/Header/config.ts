import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'accessiblePillLabel', type: 'text', admin: { description: 'Blue outlined pill beside the button, e.g. Accessible Travel' } },
    { name: 'accessiblePillUrl', type: 'text' },
    { name: 'ctaLabel', type: 'text', admin: { description: 'Orange button, e.g. Plan Your Trip' } },
    { name: 'ctaUrl', type: 'text' },
    {
      name: 'navItems',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 8,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
