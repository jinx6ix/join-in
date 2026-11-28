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

export const JoinInTours: CollectionConfig = {
  slug: 'join-in-tours',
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
    defaultColumns: ['title', 'slug', 'destination', 'duration', 'startingPrice', 'published'],
    useAsTitle: 'title',
    listSearchableFields: ['title', 'slug'],
  },
  fields: [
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
      name: 'startingLocation',
      type: 'text',
    },
    {
      name: 'endingLocation',
      type: 'text',
    },
    {
      name: 'transport',
      type: 'text',
    },
    {
      name: 'accommodation',
      type: 'text',
    },
    {
      name: 'groupMin',
      type: 'number',
      min: 1,
    },
    {
      name: 'groupMax',
      type: 'number',
      min: 1,
    },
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
      name: 'singleSupplement',
      type: 'number',
      min: 0,
    },
    {
      name: 'includedServices',
      type: 'array',
      fields: [{ name: 'item', type: 'text' }],
    },
    {
      name: 'excludedServices',
      type: 'array',
      fields: [{ name: 'item', type: 'text' }],
    },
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
    {
      name: 'faqs',
      type: 'array',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'richText', required: true },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: false,
    },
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
    afterChange: [indexNowHook((d) => `/join-tours/${d.slug}`)],
    beforeChange: [populatePublishedAt],
  },
  versions: {
    drafts: { autosave: { interval: 100 }, schedulePublish: true },
    maxPerDoc: 50,
  },
}
