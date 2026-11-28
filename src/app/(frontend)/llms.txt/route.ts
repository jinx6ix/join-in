import { getSite } from '@/lib/site'
import { getTourCards } from '@/lib/tour-data'
import { getPayloadServer } from '@/utilities/payloadServer'

export const revalidate = 3600

/** Machine-readable site guide for LLM crawlers (llmstxt.org format), built from CMS data. */
export async function GET() {
  const [site, tours, payload] = await Promise.all([getSite(), getTourCards({ kind: 'both' }), getPayloadServer()])
  const dests = (await payload.find({ collection: 'destinations', limit: 50, depth: 0, select: { name: true, slug: true }, overrideAccess: true })).docs as any[]
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `Contact: ${site.email} | ${site.phone}. Booking: ${site.depositPercent}% deposit online or by card, balance on arrival.`,
    '',
    '## Join-in tours',
    ...tours.filter((t) => t.kind === 'join-in').map((t) => `- [${t.title}](${site.url}${t.href}): ${t.days} days from ${t.currency} ${t.price}. ${t.summary}`),
    '',
    '## Budget tours',
    ...tours.filter((t) => t.kind === 'budget').map((t) => `- [${t.title}](${site.url}${t.href}): ${t.days} days from ${t.currency} ${t.price}. ${t.summary}`),
    '',
    '## Destinations',
    ...dests.map((d) => `- [${d.name}](${site.url}/destinations/${d.slug})`),
    '',
    '## Policies',
    `- [Payment terms](${site.url}/payment-terms)`,
    `- [Sitemap](${site.url}/sitemap.xml)`,
  ]
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, s-maxage=3600' } })
}
