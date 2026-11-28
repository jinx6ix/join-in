import type { Block } from 'payload'
import { link } from '@/fields/link'

export const ShortAnswersBlock: Block = {
  slug: 'shortAnswers',
  interfaceName: 'ShortAnswersBlock',
  labels: {
    singular: 'Voice & Conversational Answers',
    plural: 'Voice & Conversational Answers Sections',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'Quick Answers',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Section Heading',
      required: true,
      defaultValue: 'Planning a Kenya Safari? Here Are Quick Answers.',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Question & Answer Items',
      required: true,
      fields: [
        {
          name: 'question',
          type: 'text',
          label: 'Question',
          required: true,
        },
        {
          name: 'answer',
          type: 'richText',
          label: 'Answer',
          required: true,
        },
      ],
    },
    {
      name: 'published',
      type: 'checkbox',
      label: 'Publish Section',
      defaultValue: true,
    },
  ],
}
