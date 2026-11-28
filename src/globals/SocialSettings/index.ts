import type { GlobalConfig } from 'payload'

export const SocialSettings: GlobalConfig = {
  slug: 'social-settings',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'facebook', type: 'text' },
    { name: 'instagram', type: 'text' },
    { name: 'twitter', type: 'text' },
    { name: 'tiktok', type: 'text' },
    { name: 'youtube', type: 'text' },
    { name: 'linkedin', type: 'text' },
  ],
}
