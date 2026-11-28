import type { GlobalConfig } from 'payload'

export const ContactSettings: GlobalConfig = {
  slug: 'contact-settings',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'email', type: 'email', admin: { description: 'Bookings inbox, e.g. join-in@jaetravel.co.ke. Booking notifications are sent here.' } },
    { name: 'infoEmail', type: 'email', admin: { description: 'General enquiries inbox, e.g. info@jaetravel.co.ke.' } },
    { name: 'phone', type: 'text' },
    { name: 'whatsapp', type: 'text' },
    { name: 'address', type: 'text' },
    { name: 'addressLocality', type: 'text' },
    { name: 'addressRegion', type: 'text' },
    { name: 'addressCountry', type: 'text', defaultValue: 'KE' },
    { name: 'businessHours', type: 'text' },
  ],
}
