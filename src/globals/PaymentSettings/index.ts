import type { GlobalConfig } from 'payload'

export const PaymentSettings: GlobalConfig = {
  slug: 'payment-settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'mpesaEnvironment',
      type: 'select',
      options: [
        { label: 'Sandbox', value: 'sandbox' },
        { label: 'Production', value: 'production' },
      ],
      defaultValue: 'sandbox',
    },
    { name: 'mpesaShortcode', type: 'text' },
    { name: 'mpesaPasskey', type: 'text' },
    {
      name: 'cardGateway',
      type: 'select',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Stripe', value: 'stripe' },
        { label: 'PayPal', value: 'paypal' },
      ],
      defaultValue: 'none',
    },
    {
      name: 'bankTransferInstructions',
      type: 'richText',
    },
    { name: 'bankAccountName', type: 'text' },
    { name: 'bankAccountNumber', type: 'text' },
    { name: 'bankName', type: 'text' },
    { name: 'bankBranch', type: 'text' },
    { name: 'bankSwift', type: 'text' },
  ],
}
