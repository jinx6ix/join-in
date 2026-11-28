import type { Block } from 'payload'
import { link } from '@/fields/link'

export const UpcomingDeparturesBlock: Block = {
  slug: 'upcomingDepartures',
  interfaceName: 'UpcomingDeparturesBlock',
  labels: {
    singular: 'Upcoming Departures',
    plural: 'Upcoming Departures Sections',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'Upcoming Departures',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Section Heading',
      required: true,
      defaultValue: 'Upcoming Join-in Safari Departures',
    },
    {
      name: 'introduction',
      type: 'richText',
      label: 'Introduction',
      required: true,
    },
    {
      name: 'departureLimit',
      type: 'number',
      label: 'Number of Departures to Display',
      defaultValue: 6,
      min: 1,
      max: 12,
    },
    {
      name: 'tourType',
      type: 'select',
      label: 'Tour Type Filter',
      options: [
        { label: 'Join-in Tours', value: 'join-in' },
        { label: 'Budget Tours', value: 'budget' },
        { label: 'Both', value: 'both' },
      ],
      defaultValue: 'join-in',
    },
    {
      name: 'ctaLabel',
      type: 'text',
      label: 'View All CTA Label',
      defaultValue: 'View All Departures',
    },
    {
      name: 'ctaUrl',
      type: 'text',
      label: 'View All CTA URL',
      defaultValue: '/departures',
    },
    {
      name: 'published',
      type: 'checkbox',
      label: 'Publish Section',
      defaultValue: true,
    },
  ],
}
