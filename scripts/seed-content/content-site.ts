/**
 * Settings, navigation and keyword content. Everything here is data that lands in the CMS;
 * editors can change any of it in /admin without a deploy.
 */
export const SITE = {
  siteName: 'JaeTravel Join-in & Budget Safaris',
  primaryDomain: 'https://joininsafaris.com',
  defaultCurrency: 'USD',
  supportEmail: 'join-in@jaetravel.co.ke',
  supportPhone: '+254 726 485 228',
  tagline: 'Explore more. Spend less.',
}

export const CONTACT = {
  email: 'join-in@jaetravel.co.ke',
  infoEmail: 'info@jaetravel.co.ke',
  phone: '+254 726 485 228',
  whatsapp: '+254 726 485 228',
  addressCountry: 'KE',
  businessHours: 'Mon–Sat 08:00–18:00 (East Africa Time)',
}

export const SOCIAL = { twitter: 'https://x.com/jaetravel' }

export const SEO_DEFAULTS = {
  defaultTitleTemplate: '%s | JaeTravel Join-in & Budget Safaris',
  defaultDescription:
    'Affordable join-in and budget safari tours across Kenya and East Africa. Shared group adventures, reliable local operators, and easy, secure booking.',
  robotsDefaults: 'index,follow',
}

export const BOOKING = { holdDurationMinutes: 35, depositPercentage: 30, paymentDeadlineHours: 1 }

const link = (label: string, url: string) => ({ link: { type: 'custom', label, url, newTab: false } })

export const HEADER = {
  accessiblePillLabel: 'Accessible Travel',
  accessiblePillUrl: '/accessible-travel',
  ctaLabel: 'Plan Your Trip',
  ctaUrl: '/contact',
  navItems: [
    link('Home', '/'),
    link('Join Tours', '/join-tours'),
    link('Budget Tours', '/budget-tours'),
    link('Destinations', '/destinations'),
    link('About', '/about'),
    link('Contact', '/contact'),
  ],
}

export const FOOTER_LINKS = [
  link('About us', '/about'),
  link('Contact', '/contact'),
  link('Upcoming departures', '/departures'),
  link('Payment terms', '/payment-terms'),
  link('Accessible travel', '/accessible-travel'),
  link('Safari blog', '/posts'),
  link('Privacy policy', '/privacy-policy'),
  link('Terms and conditions', '/terms-and-conditions'),
]

export const FOOTER_DESCRIPTION = [
  'Join-in and budget safaris across Kenya and East Africa, run by JaeTravel Expeditions. Shared adventures, local guides and simple booking.',
]
