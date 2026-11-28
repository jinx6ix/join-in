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

export const Destinations: CollectionConfig = {
  slug: 'destinations',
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
    defaultColumns: ['name', 'slug', 'country', 'region', 'updatedAt'],
    useAsTitle: 'name',
    livePreview: {
      url: ({ data, req }) =>
        `/destinations/${data?.slug}`,
    },
    preview: (data, { req }) => `/destinations/${data?.slug as string}`,
  },
  fields: [
    {
      name: 'name',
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
      hooks: { beforeValidate: [slugHook('name')] },
    },
    {
      name: 'country',
      type: 'text',
      required: true,
    },
    {
      name: 'region',
      type: 'text',
    },
    {
      name: 'description',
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
        {
          name: 'image',
          type: 'relationship',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
        },
      ],
    },
    {
      name: 'attractions',
      type: 'array',
      fields: [
        { name: 'name', type: 'text' },
        { name: 'description', type: 'text' },
      ],
    },
    {
      name: 'bestTravelPeriod',
      type: 'text',
    },
    {
      name: 'relatedTours',
      type: 'relationship',
      relationTo: ['join-in-tours', 'budget-tours'],
      hasMany: true,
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

  ],
  hooks: {
    afterChange: [indexNowHook((d) => `/destinations/${d.slug}`)],
    beforeChange: [populatePublishedAt],
  },
  versions: {
    drafts: { autosave: { interval: 100 }, schedulePublish: true },
    maxPerDoc: 50,
  },
}
