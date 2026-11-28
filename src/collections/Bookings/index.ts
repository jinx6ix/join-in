import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'

export const Bookings: CollectionConfig = {
  slug: 'bookings',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  defaultPopulate: {
    bookingReference: true,
    bookingType: true,
    customer: true,
    departure: true,
    paymentStatus: true,
    bookingStatus: true,
    totalPrice: true,
    bookingDate: true,
  },
  admin: {
    defaultColumns: ['bookingReference', 'bookingType', 'customer', 'departure', 'bookingStatus', 'paymentStatus', 'totalPrice', 'bookingDate'],
    useAsTitle: 'bookingReference',
    listSearchableFields: ['bookingReference', 'customer.email'],
    description: 'Booking records. Status and payment changes are audited server-side.',
  },
  fields: [
    {
      name: 'bookingReference',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'bookingType',
      type: 'select',
      options: [
        { label: 'Join-in Tour', value: 'join-in' },
        { label: 'Budget Tour', value: 'budget' },
      ],
      required: true,
    },
    {
      name: 'tour',
      type: 'relationship',
      relationTo: ['join-in-tours', 'budget-tours'],
      required: true,
    },
    {
      name: 'departure',
      type: 'relationship',
      relationTo: 'departures',
      required: true,
    },
    {
      name: 'customer',
      type: 'relationship',
      relationTo: 'customers',
      required: true,
    },
    {
      name: 'travellerCount',
      type: 'number',
      required: true,
      min: 1,
    },
    {
      name: 'travellerInformation',
      type: 'array',
      fields: [
        { name: 'firstName', type: 'text', required: true },
        { name: 'lastName', type: 'text', required: true },
        { name: 'email', type: 'text' },
        { name: 'nationality', type: 'text' },
        { name: 'dietaryNeeds', type: 'text' },
        { name: 'accessibilityRequirements', type: 'text' },
      ],
    },
    {
      name: 'accommodationSelection',
      type: 'text',
    },
    {
      name: 'optionalExtras',
      type: 'array',
      fields: [
        { name: 'name', type: 'text' },
        { name: 'price', type: 'number', min: 0 },
      ],
    },
    {
      name: 'totalPrice',
      type: 'number',
      required: true,
      min: 0,
    },
    {
      name: 'depositDue',
      type: 'number',
      min: 0,
    },
    {
      name: 'amountPaid',
      type: 'number',
      min: 0,
      defaultValue: 0,
    },
    {
      name: 'currency',
      type: 'text',
      defaultValue: 'USD',
    },
    {
      name: 'paymentStatus',
      type: 'select',
      options: [
        { label: 'Unpaid', value: 'unpaid' },
        { label: 'Partial', value: 'partial' },
        { label: 'Paid', value: 'paid' },
        { label: 'Refunded', value: 'refunded' },
        { label: 'Failed', value: 'failed' },
      ],
      defaultValue: 'unpaid',
    },
    {
      name: 'bookingStatus',
      type: 'select',
      options: [
        { label: 'Draft', value: 'Draft' },
        { label: 'Pending', value: 'Pending' },
        { label: 'Held', value: 'Held' },
        { label: 'Awaiting Payment', value: 'Awaiting Payment' },
        { label: 'Partially Paid', value: 'Partially Paid' },
        { label: 'Confirmed', value: 'Confirmed' },
        { label: 'Cancelled', value: 'Cancelled' },
        { label: 'Expired', value: 'Expired' },
        { label: 'Refunded', value: 'Refunded' },
      ],
      defaultValue: 'Draft',
    },
    {
      name: 'reservationExpiry',
      type: 'date',
    },
    {
      name: 'bookingDate',
      type: 'date',
    },
    {
      name: 'specialRequests',
      type: 'text',
    },
  ],
}
