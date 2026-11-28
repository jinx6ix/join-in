import Link from 'next/link'
import React from 'react'
import { Accessibility, ArrowRight, ChevronDown, Menu } from 'lucide-react'

import { CMSLink } from '@/components/Link'
import { CmsImage } from '@/components/cms/CmsImage'
import { getSite } from '@/lib/site'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getPayloadServer } from '@/utilities/payloadServer'

/** Server-rendered header. Mobile menu uses <details> so every link is in the HTML and works without JS. */
export async function Header() {
  const [site, header, destsRaw] = await Promise.all([
    getSite(),
    getCachedGlobal('header', 1)() as Promise<any>,
    getPayloadServer()
      .then((p) => p.find({ collection: 'destinations', limit: 12, depth: 0, select: { name: true, slug: true }, sort: 'name', overrideAccess: true }))
      .then((r) => r.docs as any[])
      .catch(() => [] as any[]),
  ])
  // Destinations can contain duplicate slugs in the CMS; keep one per slug.
  const dests = dedupeBySlug(destsRaw)
  const items: any[] = header?.navItems || []
  const linkCls = 'block rounded-md px-1 py-2 text-sm font-medium text-join-ink hover:text-join-orange-dark focus-visible:outline-2 focus-visible:outline-join-blue'

  function dedupeBySlug(docs: any[]) {
    return Array.from(new Map(docs.map((d) => [d.slug, d])).values())
  }
  const isDest = (l: any) => /\/destinations\/?$/.test(l?.url || '')

  return (
    <header className="sticky top-0 z-40 border-b border-join-line bg-white/95 backdrop-blur">
      <div className="container mx-auto flex items-center gap-4 px-4 py-2.5">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-heading text-xl font-extrabold text-join-ink" aria-label={`${site.name} home`}>
          {site.logoUrl ? <CmsImage media={{ url: site.logoUrl, width: 180, height: 48 }} alt={`${site.name} logo`} priority className="h-11 w-auto" /> : site.name}
        </Link>

        <nav aria-label="Main" className="mx-auto hidden items-center gap-6 lg:flex">
          {items.map((it, i) =>
            isDest(it.link) && dests.length ? (
              <div key={i} className="group relative">
                <CMSLink {...it.link} className={`${linkCls} inline-flex items-center gap-1`} />
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute -right-4 top-3 h-3.5 w-3.5" />
                <ul className="invisible absolute left-0 top-full z-50 min-w-48 rounded-xl border border-join-line bg-white p-2 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {dests.map((d, i) => (
                    <li key={`${d.slug}-${i}`}><Link href={`/destinations/${d.slug}`} className="block rounded-lg px-3 py-1.5 text-sm hover:bg-join-soft">{d.name}</Link></li>
                  ))}
                </ul>
              </div>
            ) : (
              <CMSLink key={i} {...it.link} className={linkCls} />
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          {header?.accessiblePillLabel && header?.accessiblePillUrl && (
            <Link href={header.accessiblePillUrl} className="hidden items-center gap-2 rounded-full border-2 border-join-line px-4 py-1.5 text-xs font-semibold text-join-blue hover:border-join-blue xl:inline-flex">
              <Accessibility aria-hidden="true" className="h-4 w-4" />
              {header.accessiblePillLabel}
            </Link>
          )}
          {header?.ctaLabel && header?.ctaUrl && (
            <Link href={header.ctaUrl} className="hidden items-center gap-2 rounded-xl bg-join-orange px-5 py-2.5 text-sm font-semibold text-join-ink hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-join-blue sm:inline-flex">
              {header.ctaLabel}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          )}
          <details className="relative lg:hidden">
            <summary aria-label="Open menu" className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg border border-join-line">
              <Menu aria-hidden="true" className="h-5 w-5" />
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-join-line bg-white p-3 shadow-lg">
              {items.map((it, i) => <CMSLink key={i} {...it.link} className={linkCls} />)}
              {header?.ctaLabel && header?.ctaUrl && <Link href={header.ctaUrl} className="mt-2 block rounded-xl bg-join-orange px-4 py-2.5 text-center text-sm font-semibold text-join-ink">{header.ctaLabel}</Link>}
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
