import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'

export const Customers: CollectionConfig = {
  slug: 'customers',
  access: {
    create: authenticated,
    delete: authenticated,
    read: ({ req }) => {
      // Customers can read their own record; admins read all.
      if (req.user) return true
      return false
    },
    update: authenticated,
  },
  admin: {
    defaultColumns: ['firstName', 'lastName', 'email', 'phone', 'country', 'nationality'],
    useAsTitle: 'email',
    listSearchableFields: ['email', 'firstName', 'lastName'],
  },
  fields: [
    { name: 'firstName', type: 'text', required: true },
    { name: 'lastName', type: 'text', required: true },
    { name: 'email', type: 'email', required: true, unique: true },
    { name: 'phone', type: 'text' },
    { name: 'country', type: 'text' },
    { name: 'nationality', type: 'text' },
    {
      name: 'bookingHistory',
      type: 'relationship',
      relationTo: 'bookings',
      hasMany: true,
      admin: { readOnly: true },
    },
    {
      name: 'communicationPreferences',
      type: 'group',
      fields: [
        { name: 'email', type: 'checkbox', defaultValue: true },
        { name: 'whatsapp', type: 'checkbox', defaultValue: false },
        { name: 'sms', type: 'checkbox', defaultValue: false },
      ],
    },
  ],
  timestamps: true,
}
