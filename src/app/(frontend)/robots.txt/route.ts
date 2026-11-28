import { getSite } from '@/lib/site'

export const revalidate = 3600

const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bytespider', 'Amazonbot']

export async function GET() {
  const site = await getSite()
  const allow = 'Allow: /\nDisallow: /admin\nDisallow: /api/\nDisallow: /account\nDisallow: /next/'
  const body = [
    `User-agent: *\n${allow}`,
    ...AI_BOTS.map((b) => `User-agent: ${b}\n${allow}`),
    `Sitemap: ${site.url}/sitemap.xml`,
    `Host: ${site.url}`,
  ].join('\n\n')
  return new Response(body + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, s-maxage=3600' } })
}
