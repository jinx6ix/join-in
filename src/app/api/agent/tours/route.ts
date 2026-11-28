import { NextResponse } from 'next/server'

import { getSite } from '@/lib/site'
import { getTourCards } from '@/lib/tour-data'

export const revalidate = 300

/** Read-only JSON feed of tours for AI agents (used by the WebMCP `searchTours` tool). */
export async function GET(req: Request) {
  const u = new URL(req.url)
  const kind = u.searchParams.get('kind')
  const dest = (u.searchParams.get('destination') || '').toLowerCase()
  const max = Number(u.searchParams.get('maxPrice')) || Infinity
  const [site, tours] = await Promise.all([getSite(), getTourCards({ kind: kind === 'join-in' || kind === 'budget' ? kind : 'both' })])
  const list = tours
    .filter((t) => (!dest || `${t.title} ${t.destination || ''}`.toLowerCase().includes(dest)) && t.price <= max)
    .map((t) => ({ title: t.title, type: t.kind, days: t.days, fromPrice: t.price, currency: t.currency, summary: t.summary, url: `${site.url}${t.href}` }))
  return NextResponse.json({ depositPercent: site.depositPercent, balance: 'Paid on arrival', contact: { email: site.email, phone: site.phone }, tours: list })
}
