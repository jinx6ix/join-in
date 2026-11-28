import type { Field } from 'payload'

/**
 * Shared SEO/AEO/GEO fields used by tours, destinations, pages and the homepage.
 * Gives editors control of keywords and the answer-first summary without touching code.
 */
export const seoExtras: Field = {
  name: 'seoExtras',
  type: 'group',
  label: 'SEO, answer-engine and keyword settings',
  admin: { position: 'sidebar' },
  fields: [
    {
      name: 'focusKeyword',
      type: 'text',
      label: 'Focus keyword',
      admin: { description: 'Main phrase this page should rank for. Used in the slug, H1 and first paragraph.' },
    },
    {
      name: 'keywords',
      type: 'array',
      label: 'Secondary keywords',
      admin: { description: 'Related search phrases. Written into the meta keywords tag and JSON-LD.' },
      fields: [{ name: 'keyword', type: 'text', required: true }],
    },
    {
      name: 'answerSummary',
      type: 'textarea',
      label: 'Answer summary (40–60 words)',
      admin: { description: 'Direct answer shown at the top of the page. Read aloud by voice assistants and cited by AI answers.' },
    },
  ],
}

export const videoField: Field = {
  name: 'video',
  type: 'group',
  label: 'Video (optional, enables video rich results)',
  fields: [
    { name: 'title', type: 'text' },
    { name: 'description', type: 'textarea' },
    { name: 'embedUrl', type: 'text', admin: { description: 'e.g. https://www.youtube.com/embed/VIDEO_ID' } },
    { name: 'contentUrl', type: 'text', admin: { description: 'Direct video file URL (optional).' } },
    { name: 'thumbnail', type: 'upload', relationTo: 'media' },
    { name: 'uploadDate', type: 'date' },
    { name: 'duration', type: 'text', admin: { description: 'ISO 8601, e.g. PT2M30S' } },
  ],
}

export const keywordsOf = (doc: any): string[] => {
  const x = doc?.seoExtras || {}
  const list: string[] = []
  if (x.focusKeyword) list.push(x.focusKeyword)
  for (const k of x.keywords || []) if (k?.keyword) list.push(k.keyword)
  return Array.from(new Set(list))
}
