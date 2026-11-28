import type { Block } from 'payload'
import { link } from '@/fields/link'

export const SearchBlock: Block = {
  slug: 'search',
  interfaceName: 'SearchBlock',
  labels: {
    singular: 'Tour Search Widget',
    plural: 'Tour Search Widgets',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'Find Your Safari',
    },
    {
      name: 'placeholder',
      type: 'text',
      label: 'Search Placeholder',
      defaultValue: 'Search tours',
    },
    {
      name: 'showDestination',
      type: 'checkbox',
      label: 'Show Destination Filter',
      defaultValue: true,
    },
    {
      name: 'showDate',
      type: 'checkbox',
      label: 'Show Travel Date Filter',
      defaultValue: true,
    },
    {
      name: 'showTravellers',
      type: 'checkbox',
      label: 'Show Traveller Count Filter',
      defaultValue: true,
    },
    {
      name: 'showTourType',
      type: 'checkbox',
      label: 'Show Tour Type Filter',
      defaultValue: true,
    },
    {
      name: 'buttonLabel',
      type: 'text',
      label: 'Search Button Label',
      defaultValue: 'Search Tours',
    },
    {
      name: 'buttonUrl',
      type: 'text',
      label: 'Search Button URL (results page)',
      defaultValue: '/join-tours',
    },
    {
      name: 'published',
      type: 'checkbox',
      label: 'Publish Section',
      defaultValue: true,
    },
  ],
}
