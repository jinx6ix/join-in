import { abs, getSite, type Site } from '@/lib/site'
import { getPayloadServer } from '@/utilities/payloadServer'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const day = (d?: string | Date | null) => (d ? new Date(d).toISOString().slice(0, 10) : undefined)

export interface UrlEntry {
  loc: string
  lastmod?: string
  changefreq?: 'daily' | 'weekly' | 'monthly'
  priority?: string
  images?: { url: string; title?: string; caption?: string }[]
}

export function urlsetXml(entries: UrlEntry[]): string {
  const body = entries
    .map((e) => {
      const imgs = (e.images || [])
        .map((i) => `<image:image><image:loc>${esc(i.url)}</image:loc>${i.title ? `<image:title>${esc(i.title)}</image:title>` : ''}${i.caption ? `<image:caption>${esc(i.caption)}</image:caption>` : ''}</image:image>`)
        .join('')
      return `<url><loc>${esc(e.loc)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}<changefreq>${e.changefreq || 'weekly'}</changefreq><priority>${e.priority || '0.5'}</priority>${imgs}</url>`
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>`
}

export function sitemapIndexXml(site: Site, names: string[]): string {
  const now = new Date().toISOString().slice(0, 10)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${names.map((n) => `<sitemap><loc>${site.url}/sitemaps/${n}.xml</loc><lastmod>${now}</lastmod></sitemap>`).join('\n')}\n</sitemapindex>`
}

export const SITEMAP_NAMES = ['pages', 'tours', 'destinations', 'posts']

const imgs = (site: Site, doc: any, title: string) =>
  [doc.featuredImage, ...(doc.gallery || []).map((g: any) => g.image)]
    .filter((m) => m && typeof m === 'object' && m.url)
    .map((m) => ({ url: abs(site, m.url), title: m.alt || title, caption: m.alt || title }))

export async function buildSitemap(name: string): Promise<string | null> {
  const [site, payload] = await Promise.all([getSite(), getPayloadServer()])
  const find = (collection: any, where: any, depth = 1) => payload.find({ collection, where, limit: 1000, pagination: false, depth, overrideAccess: true })
  if (name === 'pages') {
    const [hp, pages] = await Promise.all([payload.findGlobal({ slug: 'homepage', depth: 0 }).catch(() => null), find('pages', { _status: { equals: 'published' } })])
    const fixed: UrlEntry[] = [
      { loc: abs(site, '/'), lastmod: day((hp as any)?.updatedAt), priority: '1.0', changefreq: 'daily' },
      { loc: abs(site, '/join-tours'), priority: '0.9', changefreq: 'daily' },
      { loc: abs(site, '/budget-tours'), priority: '0.9', changefreq: 'daily' },
      { loc: abs(site, '/destinations'), priority: '0.8' },
      { loc: abs(site, '/departures'), priority: '0.7', changefreq: 'daily' },
      { loc: abs(site, '/posts'), priority: '0.6' },
    ]
    const skip = new Set(['home', 'join-tours', 'budget-tours'])
    return urlsetXml([...fixed, ...(pages.docs as any[]).filter((p) => !skip.has(p.slug)).map((p) => ({ loc: abs(site, `/${p.slug}`), lastmod: day(p.updatedAt), priority: '0.6' }))])
  }
  if (name === 'tours') {
    const [j, b] = await Promise.all([find('join-in-tours', { published: { equals: true } }), find('budget-tours', { and: [{ published: { equals: true } }, { tourStatus: { not_equals: 'archived' } }] })])
    return urlsetXml([
      ...(j.docs as any[]).map((d) => ({ loc: abs(site, `/join-tours/${d.slug}`), lastmod: day(d.updatedAt), priority: '0.8', images: imgs(site, d, d.title) })),
      ...(b.docs as any[]).map((d) => ({ loc: abs(site, `/budget-tours/${d.slug}`), lastmod: day(d.updatedAt), priority: '0.8', images: imgs(site, d, d.title) })),
    ])
  }
  if (name === 'destinations') {
    const r = await find('destinations', {})
    return urlsetXml((r.docs as any[]).map((d) => ({ loc: abs(site, `/destinations/${d.slug}`), lastmod: day(d.updatedAt), priority: '0.7', images: imgs(site, d, d.name) })))
  }
  if (name === 'posts') {
    const r = await find('posts', { _status: { equals: 'published' } })
    return urlsetXml((r.docs as any[]).map((d) => ({ loc: abs(site, `/posts/${d.slug}`), lastmod: day(d.updatedAt), priority: '0.5', images: imgs(site, { featuredImage: d.heroImage }, d.title) })))
  }
  return null
}

export const xmlResponse = (xml: string) =>
  new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } })
