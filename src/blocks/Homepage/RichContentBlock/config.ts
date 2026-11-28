import type { Block } from 'payload'

/** Long-form, keyword-focused content section (adds crawlable depth and answer-ready copy). */
export const RichContentBlock: Block = {
  slug: 'richContent',
  interfaceName: 'RichContentBlock',
  labels: { singular: 'Rich Content Section', plural: 'Rich Content Sections' },
  fields: [
    { name: 'anchorId', type: 'text', admin: { description: 'In-page anchor (letters, numbers, hyphens). Used by the table of contents.' } },
    { name: 'heading', type: 'text', required: true },
    { name: 'headingLevel', type: 'select', defaultValue: 'h2', options: [{ label: 'H2', value: 'h2' }, { label: 'H3', value: 'h3' }] },
    { name: 'lead', type: 'textarea', admin: { description: 'One or two plain sentences that answer the heading directly.' } },
    { name: 'body', type: 'richText', required: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'imagePosition', type: 'select', defaultValue: 'right', options: [{ label: 'Right', value: 'right' }, { label: 'Left', value: 'left' }] },
    { name: 'showInContents', type: 'checkbox', defaultValue: true, label: 'List in "On this page" contents' },
    { name: 'published', type: 'checkbox', defaultValue: true },
  ],
}
