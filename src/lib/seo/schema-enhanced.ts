import { abs, type Site } from '@/lib/site'

/**
 * Data-driven JSON-LD builders. Every function takes the CMS-backed `Site` object, so brand,
 * contact and social facts are never hard-coded. Covers the Google Search Console enhancements:
 * Breadcrumbs, Events, Image metadata, Review snippets, Videos, Product snippets, Merchant listings.
 */

type Obj = Record<string, unknown>
const prune = <T extends Obj>(o: T): T => {
  Object.keys(o).forEach((k) => {
    const v = o[k]
    if (v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length)) delete o[k]
  })
  return o
}

export const orgId = (site: Site) => `${site.url}/#organization`
export const siteId = (site: Site) => `${site.url}/#website`

export interface ImageInput {
  url: string
  alt?: string
  caption?: string
  width?: number
  height?: number
  credit?: string
  creator?: string
  copyright?: string
  licenseUrl?: string
  acquireLicenseUrl?: string
}

export function imageObjectSchema(site: Site, img: ImageInput, id?: string): Obj {
  return prune({
    '@type': 'ImageObject',
    '@id': id,
    url: abs(site, img.url),
    contentUrl: abs(site, img.url),
    name: img.alt,
    caption: img.caption || img.alt,
    description: img.caption || img.alt,
    width: img.width,
    height: img.height,
    encodingFormat: /\.avif$/i.test(img.url) ? 'image/avif' : 'image/webp',
    creditText: img.credit || site.name,
    creator: { '@type': 'Organization', name: img.creator || site.name },
    copyrightNotice: img.copyright || `© ${new Date().getFullYear()} ${site.name}`,
    license: img.licenseUrl ? abs(site, img.licenseUrl) : undefined,
    acquireLicensePage: img.acquireLicenseUrl ? abs(site, img.acquireLicenseUrl) : undefined,
  })
}

export function organizationSchema(site: Site): Obj {
  return prune({
    '@type': ['Organization', 'TravelAgency'],
    '@id': orgId(site),
    name: site.name,
    url: site.url,
    description: site.description,
    logo: site.logoUrl ? imageObjectSchema(site, { url: site.logoUrl, alt: `${site.name} logo` }) : undefined,
    image: site.ogImageUrl ? abs(site, site.ogImageUrl) : undefined,
    telephone: site.phone,
    email: site.email,
    address: prune({
      '@type': 'PostalAddress',
      streetAddress: site.address.text,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    }),
    contactPoint: [
      prune({
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: site.phone,
        email: site.email,
        areaServed: 'Worldwide',
        availableLanguage: ['English', 'Swahili'],
      }),
      site.infoEmail && site.infoEmail !== site.email
        ? prune({ '@type': 'ContactPoint', contactType: 'sales', email: site.infoEmail, telephone: site.phone })
        : null,
    ].filter(Boolean),
    sameAs: site.sameAs,
    areaServed: ['Kenya', 'Tanzania', 'Uganda', 'East Africa'],
    paymentAccepted: 'Credit Card, Debit Card, M-Pesa',
    currenciesAccepted: site.currency,
  })
}

export function webSiteSchema(site: Site): Obj {
  return {
    '@type': 'WebSite',
    '@id': siteId(site),
    name: site.name,
    url: site.url,
    inLanguage: 'en',
    publisher: { '@id': orgId(site) },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${site.url}/join-tours?destination={destination}` },
      'query-input': 'required name=destination',
    },
  }
}

export function breadcrumbSchema(site: Site, items: { name: string; url: string }[], path?: string): Obj {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(site, path || items[items.length - 1]?.url || '/')}#breadcrumbs`,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(site, it.url),
    })),
  }
}

export function webPageSchema(
  site: Site,
  p: {
    path: string
    name: string
    description?: string
    type?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage' | 'ItemPage'
    published?: string
    modified?: string
    image?: ImageInput
    keywords?: string[]
    speakable?: string[]
    mainEntityId?: string
    wordCount?: number
  },
): Obj {
  const url = abs(site, p.path)
  return prune({
    '@type': p.type || 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: p.name,
    description: p.description,
    isPartOf: { '@id': siteId(site) },
    about: { '@id': orgId(site) },
    publisher: { '@id': orgId(site) },
    author: { '@id': orgId(site) },
    inLanguage: 'en',
    datePublished: p.published,
    dateModified: p.modified,
    keywords: p.keywords?.join(', '),
    breadcrumb: { '@id': `${url}#breadcrumbs` },
    primaryImageOfPage: p.image ? imageObjectSchema(site, p.image) : undefined,
    mainEntity: p.mainEntityId ? { '@id': p.mainEntityId } : undefined,
    wordCount: p.wordCount,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: p.speakable?.length ? p.speakable : ['#page-answer', '[data-speakable]'],
    },
  })
}

export function faqPageSchema(site: Site, path: string, faqs: { question: string; answer: string }[]): Obj | null {
  const list = faqs.filter((f) => f.question && f.answer)
  if (!list.length) return null
  return {
    '@type': 'FAQPage',
    '@id': `${abs(site, path)}#faq`,
    mainEntity: list.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}

export function howToSchema(
  site: Site,
  path: string,
  name: string,
  steps: { title: string; text: string }[],
): Obj | null {
  if (!steps.length) return null
  return {
    '@type': 'HowTo',
    '@id': `${abs(site, path)}#howto`,
    name,
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text })),
  }
}

export function itemListSchema(
  site: Site,
  path: string,
  name: string,
  items: { name: string; url: string; image?: string }[],
): Obj | null {
  if (!items.length) return null
  return {
    '@type': 'ItemList',
    '@id': `${abs(site, path)}#list`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => prune({ '@type': 'ListItem', position: i + 1, name: it.name, url: abs(site, it.url), image: it.image ? abs(site, it.image) : undefined })),
  }
}

export interface VideoInput {
  name: string
  description: string
  thumbnailUrl: string
  uploadDate: string
  contentUrl?: string
  embedUrl?: string
  duration?: string
}

export function videoObjectSchema(site: Site, v: VideoInput): Obj | null {
  if (!v.contentUrl && !v.embedUrl) return null
  return prune({
    '@type': 'VideoObject',
    name: v.name,
    description: v.description,
    thumbnailUrl: [abs(site, v.thumbnailUrl)],
    uploadDate: v.uploadDate,
    contentUrl: v.contentUrl,
    embedUrl: v.embedUrl,
    duration: v.duration,
    publisher: { '@id': orgId(site) },
  })
}

export interface ReviewInput {
  author: string
  body: string
  rating: number
  date?: string
}

export function reviewSchemas(reviews: ReviewInput[]): Obj[] {
  return reviews.map((r) =>
    prune({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.author },
      datePublished: r.date,
      reviewBody: r.body,
      reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5, worstRating: 1 },
    }),
  )
}

export interface TourSchemaInput {
  path: string
  name: string
  description: string
  kind: 'join-in' | 'budget'
  durationDays?: number
  price: number
  currency: string
  images: ImageInput[]
  startLocation?: string
  endLocation?: string
  keywords?: string[]
  availability: 'InStock' | 'SoldOut' | 'LimitedAvailability'
  priceValidUntil?: string
  rating?: { value: number; count: number } | null
  reviews?: ReviewInput[]
  video?: VideoInput | null
  itinerary?: { name: string; text: string }[]
  includes?: string[]
  modified?: string
}

/** Product + TouristTrip: powers Product snippets, Merchant listings, Review snippets and image metadata. */
export function tourProductSchema(site: Site, t: TourSchemaInput): Obj {
  const url = abs(site, t.path)
  const images = t.images.map((i) => imageObjectSchema(site, i))
  return prune({
    '@type': ['Product', 'TouristTrip'],
    '@id': `${url}#tour`,
    url,
    name: t.name,
    description: t.description,
    sku: t.path.replace(/^\/+/, '').replace(/\//g, '-'),
    category: t.kind === 'join-in' ? 'Join-in group safari' : 'Budget safari',
    keywords: t.keywords?.join(', '),
    image: images.length ? images : undefined,
    brand: { '@type': 'Brand', name: site.name },
    provider: { '@id': orgId(site) },
    touristType: t.kind === 'join-in' ? 'Group travellers' : 'Budget travellers',
    tripOrigin: t.startLocation ? { '@type': 'Place', name: t.startLocation } : undefined,
    itinerary: t.itinerary?.length
      ? {
          '@type': 'ItemList',
          itemListElement: t.itinerary.map((d, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: { '@type': 'Place', name: d.name, description: d.text },
          })),
        }
      : undefined,
    subjectOf: t.video ? videoObjectSchema(site, t.video) : undefined,
    offers: prune({
      '@type': 'Offer',
      '@id': `${url}#offer`,
      url,
      price: t.price,
      priceCurrency: t.currency,
      priceValidUntil: t.priceValidUntil,
      availability: `https://schema.org/${t.availability}`,
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': orgId(site) },
      shippingDetails: { '@type': 'OfferShippingDetails', doesNotShip: true },
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: t.price,
        priceCurrency: t.currency,
        referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitText: 'person' },
      },
    }),
    aggregateRating: t.rating && t.rating.count > 0
      ? { '@type': 'AggregateRating', ratingValue: t.rating.value, reviewCount: t.rating.count, bestRating: 5, worstRating: 1 }
      : undefined,
    review: t.reviews?.length ? reviewSchemas(t.reviews) : undefined,
  })
}

export interface EventInput {
  id: string
  tourName: string
  tourPath: string
  start: string
  end?: string
  location?: string
  description: string
  image?: string
  price: number
  currency: string
  soldOut: boolean
  cancelled?: boolean
  validFrom?: string
}

/** One Event per upcoming departure: powers the Events enhancement. */
export function eventSchema(site: Site, e: EventInput): Obj {
  return prune({
    '@type': 'Event',
    '@id': `${abs(site, e.tourPath)}#event-${e.id}`,
    name: `${e.tourName} departure`,
    description: e.description,
    startDate: e.start,
    endDate: e.end || e.start,
    eventStatus: `https://schema.org/${e.cancelled ? 'EventCancelled' : 'EventScheduled'}`,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: e.location || e.tourName, address: { '@type': 'PostalAddress', addressCountry: site.address.country, addressLocality: e.location } },
    image: e.image ? [abs(site, e.image)] : undefined,
    organizer: { '@id': orgId(site) },
    offers: prune({
      '@type': 'Offer',
      url: abs(site, e.tourPath),
      price: e.price,
      priceCurrency: e.currency,
      availability: `https://schema.org/${e.soldOut ? 'SoldOut' : 'InStock'}`,
      validFrom: e.validFrom,
    }),
  })
}

export function articleSchema(
  site: Site,
  a: { path: string; headline: string; description: string; image?: string; published?: string; modified?: string; author?: string },
): Obj {
  return prune({
    '@type': 'Article',
    '@id': `${abs(site, a.path)}#article`,
    headline: a.headline,
    description: a.description,
    image: a.image ? abs(site, a.image) : undefined,
    datePublished: a.published,
    dateModified: a.modified,
    author: a.author ? { '@type': 'Person', name: a.author } : { '@id': orgId(site) },
    publisher: { '@id': orgId(site) },
    mainEntityOfPage: abs(site, a.path),
  })
}
