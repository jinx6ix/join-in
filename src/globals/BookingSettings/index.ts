import type { GlobalConfig } from 'payload'

export const BookingSettings: GlobalConfig = {
  slug: 'booking-settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'holdDurationMinutes',
      type: 'number',
      min: 1,
      defaultValue: 15,
    },
    {
      name: 'depositPercentage',
      type: 'number',
      min: 0,
      max: 100,
      defaultValue: 30,
    },
    {
      name: 'paymentDeadlineHours',
      type: 'number',
      min: 1,
      defaultValue: 24,
    },
    {
      name: 'cancellationPolicyText',
      type: 'richText',
    },
  ],
}
