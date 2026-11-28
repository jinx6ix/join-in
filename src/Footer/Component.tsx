import Link from 'next/link'
import React from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'

import { CMSLink } from '@/components/Link'
import RichText from '@/components/RichText'
import { getSite } from '@/lib/site'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getPayloadServer } from '@/utilities/payloadServer'

export async function Footer() {
  const [site, footer, data] = await Promise.all([
    getSite(),
    getCachedGlobal('footer', 1)() as Promise<any>,
    (async () => {
      try {
        const p = await getPayloadServer()
        const q = (collection: any, where?: any) => p.find({ collection, where, limit: 6, depth: 0, select: { title: true, name: true, slug: true }, sort: '-updatedAt', overrideAccess: true }).then((r) => r.docs as any[])
        const [join, budget, dests] = await Promise.all([q('join-in-tours', { published: { equals: true } }), q('budget-tours', { published: { equals: true } }), q('destinations')])
        return { join, budget, dests }
      } catch {
        return { join: [], budget: [], dests: [] }
      }
    })(),
  ])
  const h = 'font-heading text-sm font-bold uppercase tracking-wide text-white'
  const a = 'text-sm text-white/80 hover:text-white hover:underline'

  const dedupeBySlug = (docs: any[]) => Array.from(new Map(docs.map((d) => [d.slug, d])).values())

  return (
    <footer className="mt-16 bg-[#1c1a17] text-white">
      <div className="container mx-auto grid gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <p className="font-heading text-xl font-extrabold">{site.name}</p>
          {footer?.description && <div className="mt-3 text-sm text-white/80"><RichText data={footer.description} enableGutter={false} enableProse={false} /></div>}
          <ul className="mt-4 grid list-none gap-2 p-0 text-sm text-white/85">
            {site.phone && <li><a href={site.phoneHref} className="inline-flex items-center gap-2 hover:underline"><Phone aria-hidden="true" className="h-4 w-4" />{site.phone}</a></li>}
            {site.email && <li><a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:underline"><Mail aria-hidden="true" className="h-4 w-4" />{site.email}</a></li>}
            {site.address.text && <li className="inline-flex items-start gap-2"><MapPin aria-hidden="true" className="mt-0.5 h-4 w-4" />{site.address.text}</li>}
          </ul>
        </div>
        <nav aria-label="Join-in tours"><h2 className={h}>Join-in tours</h2>
          <ul className="mt-3 grid list-none gap-2 p-0">
            {data.join.map((t) => <li key={t.slug}><Link className={a} href={`/join-tours/${t.slug}`}>{t.title}</Link></li>)}
            <li><Link className={`${a} font-semibold`} href="/join-tours">All join-in tours</Link></li>
          </ul></nav>
        <nav aria-label="Budget tours"><h2 className={h}>Budget tours</h2>
          <ul className="mt-3 grid list-none gap-2 p-0">
            {data.budget.map((t) => <li key={t.slug}><Link className={a} href={`/budget-tours/${t.slug}`}>{t.title}</Link></li>)}
            <li><Link className={`${a} font-semibold`} href="/budget-tours">All budget tours</Link></li>
          </ul></nav>
        <nav aria-label="Destinations"><h2 className={h}>Destinations</h2>
          <ul className="mt-3 grid list-none gap-2 p-0">
            {dedupeBySlug(data.dests).map((d, i) => <li key={`${d.slug}-${i}`}><Link className={a} href={`/destinations/${d.slug}`}>{d.name}</Link></li>)}
          </ul></nav>
        <nav aria-label="Company"><h2 className={h}>Company</h2>
          <ul className="mt-3 grid list-none gap-2 p-0">
            {(footer?.navItems || []).map((n: any, i: number) => <li key={i}><CMSLink {...n.link} className={a} /></li>)}
            <li><a className={a} href="/sitemap.xml">Sitemap</a></li>
          </ul>
          {site.sameAs.length > 0 && (
            <ul className="mt-4 flex list-none flex-wrap gap-3 p-0 text-sm">
              {site.sameAs.map((u) => <li key={u}><a className={a} href={u} rel="noopener me" target="_blank">{new URL(u).hostname.replace('www.', '').split('.')[0]}</a></li>)}
            </ul>
          )}
        </nav>
      </div>
      <form action="/search" method="get" role="search" aria-label="Search the site" {...({ toolname: 'siteSearch', tooldescription: 'Search tours, destinations and guides on this website' } as Record<string, string>)} className="container mx-auto flex flex-wrap items-end gap-3 px-4 pb-8">
        <label className="text-sm text-white/85">Search the site
          <input type="search" name="q" {...({ toolparamdescription: 'Search words, for example Amboseli or budget safari' } as Record<string, string>)} className="mt-1 block w-64 max-w-full rounded-lg border border-white/30 bg-white/10 px-3 py-2 text-white placeholder:text-white/50" placeholder="Amboseli, budget safari…" />
        </label>
        <button type="submit" className="rounded-lg bg-join-orange px-4 py-2 text-sm font-semibold text-join-ink">Search</button>
      </form>
      <p className="border-t border-white/15 px-4 py-4 text-center text-xs text-white/70">© {new Date().getFullYear()} {site.name}. A JaeTravel Expeditions brand.</p>
    </footer>
  )
}
