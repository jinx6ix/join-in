/**
 * Content seed for the join-in & budget safaris site.
 *
 *   pnpm seed:content            # idempotent: creates or updates by slug, safe to re-run
 *
 * Uses the Payload Local API, so it works with whichever database adapter the project is configured for
 * (MongoDB today; Postgres/SQLite if you switch) and runs every collection hook and validation.
 * Images are NOT seeded: upload WebP/AVIF files in /admin > Media and attach them to the records.
 */
import { getPayload } from 'payload'

import config from '../../src/payload.config'
import { lexicalFromParagraphs, lexicalDoc } from '../../src/utilities/lexical'
import { BOOKING, CONTACT, FOOTER_DESCRIPTION, FOOTER_LINKS, HEADER, SEO_DEFAULTS, SITE, SOCIAL } from './content-site'
import { DESTINATIONS } from './content-destinations'
import { FAQS } from './content-faqs'
import { HOMEPAGE_LAYOUT, HOMEPAGE_SEO } from './content-home'
import { PAGES } from './content-pages'
import { BUDGET_TOURS, JOIN_TOURS } from './content-tours'

const ctx = { disableRevalidate: true }
const log = (...a: unknown[]) => console.log('•', ...a)
const rich = (paragraphs: string[]) => lexicalFromParagraphs(paragraphs)
const kw = (list: string[]) => list.map((keyword) => ({ keyword }))

async function main() {
  const payload = await getPayload({ config })

  const upsert = async (collection: any, where: any, data: any) => {
    const found = await payload.find({ collection, where, limit: 1, depth: 0, overrideAccess: true, draft: false })
    if (found.docs[0]) return payload.update({ collection, id: found.docs[0].id, data, overrideAccess: true, context: ctx })
    return payload.create({ collection, data, overrideAccess: true, context: ctx })
  }
  const setGlobal = (slug: any, data: any) => payload.updateGlobal({ slug, data, overrideAccess: true, context: ctx })

  // ---- Settings (contact details, deposit %, SEO defaults) -------------------------------------
  await setGlobal('site-settings', SITE)
  await setGlobal('contact-settings', CONTACT)
  await setGlobal('social-settings', SOCIAL)
  await setGlobal('seo-settings', SEO_DEFAULTS)
  await setGlobal('booking-settings', BOOKING)
  log('settings saved')

  // ---- Destinations ----------------------------------------------------------------------------
  const destId: Record<string, string> = {}
  for (const d of DESTINATIONS) {
    const doc: any = await upsert('destinations', { slug: { equals: d.slug } }, {
      name: d.name, slug: d.slug, country: d.country, region: d.region,
      description: rich(d.description), bestTravelPeriod: d.bestTravelPeriod, attractions: d.attractions,
      meta: { title: `${d.name} Safari | Join-in & Budget Tours`, description: d.answerSummary.slice(0, 158) },
      seoExtras: { focusKeyword: d.focus, keywords: kw(d.keywords), answerSummary: d.answerSummary },
    })
    destId[d.slug] = doc.id
  }
  log('destinations:', Object.keys(destId).length)

  // ---- FAQs ------------------------------------------------------------------------------------
  for (const f of FAQS) {
    await upsert('faqs', { question: { equals: f.question } }, {
      question: f.question, answer: rich([f.answer]), category: f.category, sortOrder: f.sortOrder, published: true,
      relatedDestination: f.destination ? destId[Object.keys(destId).find((s) => s.startsWith(f.destination!)) || ''] : undefined,
    })
  }
  log('faqs:', FAQS.length)

  // ---- Tours -----------------------------------------------------------------------------------
  const now = new Date().toISOString()
  const common = (t: any) => ({
    title: t.title, slug: t.slug, shortDescription: t.short, fullDescription: rich(t.description),
    destinations: [destId[t.destination]].filter(Boolean), durationDays: t.days, durationNights: t.nights,
    startingPrice: t.price, currency: 'USD', singleSupplement: t.single, featured: t.featured,
    itinerary: t.itinerary.map((d: any) => ({ dayNumber: d.d, title: d.t, description: rich([d.x]), meals: d.meals })),
    faqs: t.faqs.map(([question, answer]: string[]) => ({ question, answer: rich([answer]) })),
    highlights: t.highlights, bestFor: t.bestFor, published: true, publishedAt: now, _status: 'published',
    meta: { title: t.metaTitle, description: t.metaDesc },
    seoExtras: { focusKeyword: t.focus, keywords: kw(t.keywords), answerSummary: t.answer },
  })

  const joinIds: Record<string, any> = {}
  for (const t of JOIN_TOURS) {
    joinIds[t.slug] = await upsert('join-in-tours', { slug: { equals: t.slug } }, {
      ...common(t), startingLocation: t.start, endingLocation: t.end, transport: t.transport, accommodation: t.accommodation,
      groupMin: t.groupMin, groupMax: t.groupMax,
      includedServices: t.includes.map((item: string) => ({ item })), excludedServices: t.excludes.map((item: string) => ({ item })),
    })
  }
  const budgetIds: Record<string, any> = {}
  for (const t of BUDGET_TOURS) {
    budgetIds[t.slug] = await upsert('budget-tours', { slug: { equals: t.slug } }, {
      ...common(t), tourStatus: 'published', tourCategory: 'budget', pricePerPerson: t.price, childPricing: (t as any).child,
      groupPricing: (t as any).group, startingPoint: t.start, endingPoint: t.end, transportType: t.transport, accommodationType: t.accommodation,
      minTravellers: t.groupMin, maxTravellers: t.groupMax,
      includedItems: t.includes.map((item: string) => ({ item })), excludedItems: t.excludes.map((item: string) => ({ item })),
      optionalExtras: ((t as any).extras || []).map((extra: string) => ({ extra })),
    })
  }
  log('tours:', JOIN_TOURS.length + BUDGET_TOURS.length)

  // ---- Departures for join-in tours (every 14 days, 8 per tour; skipped when dates already exist) --
  let offset = 0
  for (const t of JOIN_TOURS) {
    const tourId = joinIds[t.slug].id
    const existing = await payload.count({ collection: 'departures', where: { joinInTour: { equals: tourId } }, overrideAccess: true })
    if (existing.totalDocs === 0) {
      const base = new Date()
      base.setUTCHours(0, 0, 0, 0)
      base.setUTCDate(base.getUTCDate() + 10 + ((5 - base.getUTCDay() + 7) % 7) + offset)
      for (let i = 0; i < 8; i++) {
        const d = new Date(base)
        d.setUTCDate(base.getUTCDate() + i * 14)
        const r = new Date(d)
        r.setUTCDate(d.getUTCDate() + t.nights + 1)
        await payload.create({
          collection: 'departures',
          overrideAccess: true,
          context: ctx,
          data: { tourType: 'join-in', joinInTour: tourId, departureDate: d.toISOString(), returnDate: r.toISOString(), capacity: t.groupMax, minGroupSize: t.groupMin, maxGroupSize: t.groupMax, departureStatus: 'open' } as any,
        })
      }
    }
    offset += 7
  }
  log('departures ready')

  // ---- CMS pages -------------------------------------------------------------------------------
  for (const pg of PAGES) {
    await upsert('pages', { slug: { equals: pg.slug } }, { ...pg, publishedAt: now, _status: 'published' })
  }
  log('pages:', PAGES.length)

  // ---- Homepage, header and footer -------------------------------------------------------------
  await setGlobal('homepage', { ...HOMEPAGE_SEO, layout: HOMEPAGE_LAYOUT })
  await setGlobal('header', HEADER)
  await setGlobal('footer', { description: lexicalDoc(FOOTER_DESCRIPTION.map((text) => ({ type: 'p' as const, text }))), navItems: FOOTER_LINKS })
  log('homepage, header, footer saved')

  console.log('\nDone. Next: upload WebP/AVIF images in /admin > Media and attach them (hero background, tour and destination photos).')
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
