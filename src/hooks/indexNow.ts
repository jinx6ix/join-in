import type { CollectionAfterChangeHook } from 'payload'

/** Ping IndexNow (Bing, Yandex, etc.) when a published document changes, so new tours get crawled fast. */
export const indexNowHook =
  (basePath: (doc: any) => string): CollectionAfterChangeHook =>
  async ({ doc }) => {
    const key = process.env.INDEXNOW_KEY
    const site = process.env.NEXT_PUBLIC_SITE_URL
    if (!key || !site || doc?.published === false || doc?._status === 'draft') return doc
    try {
      const host = new URL(site).host
      await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ host, key, keyLocation: `${site}/indexnow-key.txt`, urlList: [`${site}${basePath(doc)}`] }),
      })
    } catch {}
    return doc
  }
