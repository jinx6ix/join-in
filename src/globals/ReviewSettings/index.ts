import type { GlobalConfig } from 'payload'

export const ReviewSettings: GlobalConfig = {
  slug: 'review-settings',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'displayThreshold', type: 'number', min: 1, max: 5, defaultValue: 4 },
    { name: 'sources', type: 'array', fields: [{ name: 'source', type: 'text' }] },
    { name: 'aggregationMethod', type: 'select', options: [{ label: 'Average', value: 'average' }, { label: 'Weighted', value: 'weighted' }], defaultValue: 'average' },
  ],
}
