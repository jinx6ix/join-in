import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { anyone } from '../../access/anyone'

export const FAQs: CollectionConfig = {
  slug: 'faqs',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['question', 'category', 'relatedTour', 'relatedDestination', 'published', 'sortOrder'],
    useAsTitle: 'question',
    listSearchableFields: ['question', 'answer'],
  },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'richText', required: true },
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'General', value: 'general' },
        { label: 'Booking', value: 'booking' },
        { label: 'Payment', value: 'payment' },
        { label: 'Join-in Safari', value: 'join-in' },
        { label: 'Budget Safari', value: 'budget' },
        { label: 'Destinations', value: 'destinations' },
      ],
      defaultValue: 'general',
    },
    {
      name: 'relatedTour',
      type: 'relationship',
      relationTo: ['join-in-tours', 'budget-tours'],
    },
    {
      name: 'relatedDestination',
      type: 'relationship',
      relationTo: 'destinations',
    },
    { name: 'published', type: 'checkbox', defaultValue: false },
    { name: 'sortOrder', type: 'number', defaultValue: 0 },
  ],
  timestamps: true,
}
