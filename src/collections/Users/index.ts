import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    admin: authenticated,
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['name', 'email'],
    useAsTitle: 'name',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      options: [
        { label: 'Super Admin', value: 'super-admin' },
        { label: 'Administrator', value: 'administrator' },
        { label: 'Tour Manager', value: 'tour-manager' },
        { label: 'Booking Manager', value: 'booking-manager' },
        { label: 'Finance Manager', value: 'finance-manager' },
        { label: 'Content Editor', value: 'content-editor' },
        { label: 'Customer', value: 'customer' },
      ],
      defaultValue: 'customer',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Suspended', value: 'suspended' },
      ],
      defaultValue: 'active',
    },
    {
      name: 'phone',
      type: 'text',
    },
    {
      name: 'lastLogin',
      type: 'date',
    },
  ],
  timestamps: true,
}
