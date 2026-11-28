import type { CollectionConfig } from 'payload'
import { indexNowHook } from '../../hooks/indexNow'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { seoExtras, videoField } from '../../fields/seo'
import { slugHook } from '../../hooks/formatSlug'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const BudgetTours: CollectionConfig = {
  slug: 'budget-tours',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'tourCategory', 'durationDays', 'startingPrice', 'tourStatus', 'published'],
    useAsTitle: 'title',
    listSearchableFields: ['title', 'slug'],
  },
  fields: [
    // IDENTITY
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { description: 'Keyword-rich URL slug. Auto-generated from the focus keyword or title when empty.' },
      hooks: { beforeValidate: [slugHook('title')] },
    },
    {
      name: 'shortDescription',
      type: 'text',
      required: true,
    },
    {
      name: 'fullDescription',
      type: 'richText',
      required: true,
    },
    {
      name: 'featuredImage',
      type: 'relationship',
      relationTo: 'media',
    },
    {
      name: 'gallery',
      type: 'array',
      fields: [
        { name: 'image', type: 'relationship', relationTo: 'media', required: true },
        { name: 'caption', type: 'text' },
      ],
    },
    {
      name: 'destinations',
      type: 'relationship',
      relationTo: 'destinations',
      hasMany: true,
    },
    {
      name: 'tourCategory',
      type: 'select',
      options: [
        { label: 'Join-in Tour', value: 'join-in' },
        { label: 'Budget Tour', value: 'budget' },
      ],
      defaultValue: 'budget',
    },
    {
      name: 'tourStatus',
      type: 'select',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
        { label: 'Archived', value: 'archived' },
      ],
      defaultValue: 'draft',
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
    // TRAVEL
    {
      name: 'durationDays',
      type: 'number',
      required: true,
      min: 1,
    },
    {
      name: 'durationNights',
      type: 'number',
      min: 0,
    },
    {
      name: 'startingPoint',
      type: 'text',
    },
    {
      name: 'endingPoint',
      type: 'text',
    },
    {
      name: 'transportType',
      type: 'text',
    },
    {
      name: 'accommodationType',
      type: 'text',
    },
    {
      name: 'minTravellers',
      type: 'number',
      min: 1,
    },
    {
      name: 'maxTravellers',
      type: 'number',
      min: 1,
    },
    {
      name: 'suitableTravellerTypes',
      type: 'array',
      fields: [{ name: 'type', type: 'text' }],
    },
    // PRICING
    {
      name: 'startingPrice',
      type: 'number',
      required: true,
      min: 0,
    },
    {
      name: 'currency',
      type: 'select',
      options: [
        { label: 'US Dollar', value: 'USD' },
        { label: 'Euro', value: 'EUR' },
        { label: 'Kenyan Shilling', value: 'KES' },
      ],
      defaultValue: 'USD',
    },
    {
      name: 'pricePerPerson',
      type: 'number',
      min: 0,
    },
    {
      name: 'childPricing',
      type: 'number',
      min: 0,
    },
    {
      name: 'singleSupplement',
      type: 'number',
      min: 0,
    },
    {
      name: 'groupPricing',
      type: 'array',
      fields: [
        { name: 'minTravellers', type: 'number' },
        { name: 'pricePerPerson', type: 'number' },
      ],
    },
    {
      name: 'seasonalPricing',
      type: 'array',
      fields: [
        { name: 'season', type: 'text' },
        { name: 'pricePerPerson', type: 'number' },
      ],
    },
    {
      name: 'promotionalPricing',
      type: 'number',
      min: 0,
    },
    {
      name: 'depositConfiguration',
      type: 'number',
      min: 0,
      max: 100,
    },
    {
      name: 'remainingBalance',
      type: 'number',
      min: 0,
    },
    {
      name: 'paymentDeadline',
      type: 'date',
    },
    // ITINERARY
    {
      name: 'itinerary',
      type: 'array',
      fields: [
        { name: 'dayNumber', type: 'number', required: true },
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'richText' },
        { name: 'activities', type: 'array', fields: [{ name: 'activity', type: 'text' }] },
        { name: 'meals', type: 'text' },
        { name: 'accommodation', type: 'text' },
        { name: 'transport', type: 'text' },
      ],
    },
    // INCLUSIONS
    {
      name: 'includedItems',
      type: 'array',
      fields: [{ name: 'item', type: 'text' }],
    },
    {
      name: 'excludedItems',
      type: 'array',
      fields: [{ name: 'item', type: 'text' }],
    },
    {
      name: 'parkFees',
      type: 'number',
      min: 0,
    },
    {
      name: 'includedAccommodation',
      type: 'text',
    },
    {
      name: 'includedMeals',
      type: 'text',
    },
    {
      name: 'includedTransport',
      type: 'text',
    },
    {
      name: 'guideServices',
      type: 'text',
    },
    {
      name: 'optionalExtras',
      type: 'array',
      fields: [{ name: 'extra', type: 'text' }],
    },
    // DEPARTURES
    {
      name: 'departures',
      type: 'relationship',
      relationTo: 'departures',
      hasMany: true,
    },
    {
      name: 'bookingDeadline',
      type: 'date',
    },
    {
      name: 'capacity',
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
      defaultValue: 'draft',
    },
    // SEO
    {
      name: 'meta',
      type: 'group',
      label: 'SEO',
      fields: [
        OverviewField({
          titlePath: 'meta.title',
          descriptionPath: 'meta.description',
          imagePath: 'meta.image',
        }),
        MetaTitleField({ hasGenerateFn: true }),
        MetaImageField({ relationTo: 'media' }),
        MetaDescriptionField({}),
        PreviewField({ hasGenerateFn: true, titlePath: 'meta.title', descriptionPath: 'meta.description' }),
      ],
    },
    {
      name: 'faqs',
      type: 'array',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'richText', required: true },
      ],
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar' },
    },
    seoExtras,
    videoField,
    {
      name: 'highlights',
      type: 'array',
      label: 'Tour highlights (icons row)',
      fields: [
        { name: 'text', type: 'text', required: true },
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'checkCircle',
          options: [
            { label: 'Check', value: 'checkCircle' },
            { label: 'Star', value: 'star' },
            { label: 'Shield', value: 'shieldCheck' },
            { label: 'Wallet', value: 'wallet' },
            { label: 'Headset', value: 'headset' },
          ],
        },
      ],
    },
    {
      name: 'bestFor',
      type: 'text',
      label: 'Best for (one sentence)',
    },

  ],
  hooks: {
    afterChange: [indexNowHook((d) => `/budget-tours/${d.slug}`)],
    beforeChange: [populatePublishedAt],
  },
  versions: {
    drafts: { autosave: { interval: 100 }, schedulePublish: true },
    maxPerDoc: 50,
  },
}
