import { buildSitemap, xmlResponse } from '@/lib/seo/sitemap'

export const revalidate = 3600

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const xml = await buildSitemap(name.replace(/\.xml$/, ''))
  return xml ? xmlResponse(xml) : new Response('Not found', { status: 404 })
}
