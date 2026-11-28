import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'

export const Payments: CollectionConfig = {
  slug: 'payments',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['booking', 'provider', 'amount', 'currency', 'status', 'paymentDate'],
    useAsTitle: 'providerTransactionId',
    listSearchableFields: ['providerTransactionId', 'providerReference'],
    description: 'Payment records. Full card details are never stored.',
  },
  fields: [
    {
      name: 'booking',
      type: 'relationship',
      relationTo: 'bookings',
      required: true,
    },
    {
      name: 'provider',
      type: 'select',
      options: [
        { label: 'M-Pesa (Daraja)', value: 'mpesa' },
        { label: 'Card', value: 'card' },
        { label: 'Bank Transfer', value: 'bank-transfer' },
      ],
      required: true,
    },
    {
      name: 'providerTransactionId',
      type: 'text',
    },
    {
      name: 'amount',
      type: 'number',
      required: true,
      min: 0,
    },
    {
      name: 'currency',
      type: 'text',
      required: true,
    },
    {
      name: 'paymentMethod',
      type: 'text',
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Completed', value: 'completed' },
        { label: 'Failed', value: 'failed' },
        { label: 'Refunded', value: 'refunded' },
      ],
      required: true,
      defaultValue: 'pending',
    },
    {
      name: 'providerReference',
      type: 'text',
    },
    {
      name: 'paymentDate',
      type: 'date',
    },
    {
      name: 'verifiedTimestamp',
      type: 'date',
    },
  ],
  timestamps: true,
}
