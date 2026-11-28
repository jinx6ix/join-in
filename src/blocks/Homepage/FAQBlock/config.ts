import type { Block } from 'payload'
import { link } from '@/fields/link'

export const FAQBlock: Block = {
  slug: 'faq',
  interfaceName: 'FAQBlock',
  labels: {
    singular: 'FAQ Section',
    plural: 'FAQ Sections',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'Frequently Asked Questions',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Section Heading',
      required: true,
      defaultValue: 'Frequently Asked Questions About Join-in & Budget Safaris',
    },
    {
      name: 'introduction',
      type: 'richText',
      label: 'Introduction',
    },
    {
      name: 'faqLimit',
      type: 'number',
      label: 'Number of FAQs to Display',
      defaultValue: 6,
      min: 1,
      max: 20,
    },
    {
      name: 'category',
      type: 'select',
      label: 'FAQ Category Filter',
      options: [
        { label: 'General', value: 'general' },
        { label: 'Booking', value: 'booking' },
        { label: 'Payment', value: 'payment' },
        { label: 'Join-in Safari', value: 'join-in' },
        { label: 'Budget Safari', value: 'budget' },
        { label: 'Destinations', value: 'destinations' },
        { label: 'All', value: 'all' },
      ],
      defaultValue: 'all',
    },
    {
      name: 'published',
      type: 'checkbox',
      label: 'Publish Section',
      defaultValue: true,
    },
  ],
}
