import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'

export const Departures: CollectionConfig = {
  slug: 'departures',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    departureDate: true,
    departureStatus: true,
    capacity: true,
    confirmedSeats: true,
    heldSeats: true,
  },
  admin: {
    defaultColumns: ['tourType', 'tour', 'departureDate', 'capacity', 'confirmedSeats', 'availableSeats', 'departureStatus'],
    useAsTitle: 'departureDate',
    listSearchableFields: ['departureDate'],
  },
  fields: [
    {
      name: 'tourType',
      type: 'select',
      options: [
        { label: 'Join-in Tour', value: 'join-in' },
        { label: 'Budget Tour', value: 'budget' },
      ],
      required: true,
    },
    {
      name: 'joinInTour',
      type: 'relationship',
      relationTo: 'join-in-tours',
      admin: {
        condition: (_, { tourType } = {}) => tourType === 'join-in',
      },
    },
    {
      name: 'budgetTour',
      type: 'relationship',
      relationTo: 'budget-tours',
      admin: {
        condition: (_, { tourType } = {}) => tourType === 'budget',
      },
    },
    {
      name: 'departureDate',
      type: 'date',
      required: true,
    },
    {
      name: 'returnDate',
      type: 'date',
    },
    {
      name: 'bookingDeadline',
      type: 'date',
    },
    {
      name: 'capacity',
      type: 'number',
      required: true,
      min: 1,
    },
    {
      name: 'heldSeats',
      type: 'number',
      min: 0,
      defaultValue: 0,
    },
    {
      name: 'confirmedSeats',
      type: 'number',
      min: 0,
      defaultValue: 0,
    },
    {
      name: 'minGroupSize',
      type: 'number',
      min: 1,
    },
    {
      name: 'maxGroupSize',
      type: 'number',
      min: 1,
    },
    {
      name: 'departureStatus',
      type: 'select',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Open', value: 'open' },
        { label: 'Filling Fast', value: 'filling-fast' },
        { label: 'Confirmed', value: 'confirmed' },
        { label: 'Sold Out', value: 'sold-out' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
      defaultValue: 'open',
    },
    {
      name: 'priceOverride',
      type: 'number',
      min: 0,
    },
    {
      name: 'confirmationRequirements',
      type: 'text',
    },
  ],
}
