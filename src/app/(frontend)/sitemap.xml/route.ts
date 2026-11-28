import { SITEMAP_NAMES, sitemapIndexXml, xmlResponse } from '@/lib/seo/sitemap'
import { getSite } from '@/lib/site'

export const revalidate = 3600

export async function GET() {
  return xmlResponse(sitemapIndexXml(await getSite(), SITEMAP_NAMES))
}
