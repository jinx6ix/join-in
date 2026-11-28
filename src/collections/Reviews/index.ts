import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { anyone } from '../../access/anyone'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['customerName', 'rating', 'tour', 'source', 'verified', 'published'],
    useAsTitle: 'customerName',
    listSearchableFields: ['customerName', 'reviewText'],
  },
  fields: [
    { name: 'customerName', type: 'text', required: true },
    { name: 'reviewText', type: 'text', required: true },
    {
      name: 'rating',
      type: 'number',
      required: true,
      min: 1,
      max: 5,
    },
    {
      name: 'tour',
      type: 'relationship',
      relationTo: ['join-in-tours', 'budget-tours'],
    },
    {
      name: 'source',
      type: 'select',
      options: [
        { label: 'CMS', value: 'cms' },
        { label: 'Google', value: 'google' },
        { label: 'SafariBookings', value: 'safaribookings' },
        { label: 'TripAdvisor', value: 'tripadvisor' },
      ],
      defaultValue: 'cms',
    },
    { name: 'sourceUrl', type: 'text' },
    { name: 'verified', type: 'checkbox', defaultValue: false },
    { name: 'published', type: 'checkbox', defaultValue: false },
  ],
  timestamps: true,
}
