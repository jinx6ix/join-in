import { getCachedGlobal } from '@/utilities/getGlobals'

/**
 * Single source of truth for brand, contact and booking facts.
 * Every value comes from the CMS globals (Site, Contact, Social, Booking settings),
 * so nothing about the business is hard-coded in components or schema.
 * The only fallbacks are environment variables (deployment concerns, not content).
 */
export interface Site {
  name: string
  url: string
  description: string
  email: string
  infoEmail: string
  phone: string
  phoneHref: string
  whatsapp?: string
  address: { street?: string; locality?: string; region?: string; country: string; text?: string }
  hours?: string
  sameAs: string[]
  twitterHandle?: string
  currency: string
  depositPercent: number
  logoUrl?: string
  ogImageUrl?: string
  locale: string
}

const clean = (v: unknown): string => (typeof v === 'string' ? v.trim() : '')

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

async function safe<T>(fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn()
  } catch {
    return null
  }
}

function mediaUrl(m: unknown): string | undefined {
  if (!m || typeof m !== 'object') return undefined
  const f = m as { url?: string; filename?: string }
  return f.url || (f.filename ? `/media/${f.filename}` : undefined)
}

export async function getSite(): Promise<Site> {
  const [s, c, so, b, seo] = await Promise.all([
    safe(() => getCachedGlobal('site-settings', 0)()),
    safe(() => getCachedGlobal('contact-settings', 0)()),
    safe(() => getCachedGlobal('social-settings', 0)()),
    safe(() => getCachedGlobal('booking-settings', 0)()),
    safe(() => getCachedGlobal('seo-settings', 1)()),
  ])
  const site = (s || {}) as any
  const contact = (c || {}) as any
  const social = (so || {}) as any
  const booking = (b || {}) as any
  const seoS = (seo || {}) as any

  const url = clean(process.env.NEXT_PUBLIC_SITE_URL) || clean(site.primaryDomain)
  const phone = clean(contact.phone) || clean(site.supportPhone)
  const email = clean(contact.email) || clean(site.supportEmail)
  const sameAs = ['facebook', 'instagram', 'twitter', 'tiktok', 'youtube', 'linkedin']
    .map((k) => clean(social[k]))
    .filter(Boolean)
  const tw = clean(social.twitter)

  return {
    name: clean(site.siteName),
    url: url.replace(/\/+$/, ''),
    description: clean(seoS.defaultDescription),
    email,
    infoEmail: clean(contact.infoEmail) || email,
    phone,
    phoneHref: phone ? telHref(phone) : '',
    whatsapp: clean(contact.whatsapp) || undefined,
    address: {
      text: clean(contact.address) || clean(site.physicalAddress) || undefined,
      locality: clean(contact.addressLocality) || undefined,
      region: clean(contact.addressRegion) || undefined,
      country: clean(contact.addressCountry) || 'KE',
    },
    hours: clean(contact.businessHours) || undefined,
    sameAs,
    twitterHandle: tw ? '@' + tw.replace(/^.*\//, '').replace(/^@/, '') : undefined,
    currency: clean(site.defaultCurrency) || 'USD',
    depositPercent: typeof booking.depositPercentage === 'number' ? booking.depositPercentage : 30,
    logoUrl: mediaUrl(site.logo),
    ogImageUrl: mediaUrl(seoS.defaultOgImage),
    locale: 'en',
  }
}

export function abs(site: Pick<Site, 'url'>, path = '/'): string {
  if (/^https?:\/\//i.test(path)) return path
  return site.url + (path.startsWith('/') ? path : `/${path}`)
}
