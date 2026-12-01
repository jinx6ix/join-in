import React from 'react'

import { cn } from '@/utilities/ui'

type SizeEntry = { url?: string | null; width?: number | null; height?: number | null }
export interface MediaDoc {
  url?: string | null
  alt?: string | null
  width?: number | null
  height?: number | null
  mimeType?: string | null
  sizes?: Record<string, SizeEntry | undefined> | null
  creditText?: string | null
}

export const isMedia = (m: unknown): m is MediaDoc => !!m && typeof m === 'object' && 'url' in (m as object)

/** srcset built only from the WebP/AVIF renditions Payload generates for every upload. */
export function buildSrcSet(m: MediaDoc): string | undefined {
  const entries = Object.values(m.sizes || {}).filter((s): s is SizeEntry => !!s?.url && !!s.width)
  if (m.url && m.width) entries.push({ url: m.url, width: m.width })
  const seen = new Set<number>()
  const parts = entries
    .sort((a, b) => (a.width || 0) - (b.width || 0))
    .filter((s) => (seen.has(s.width!) ? false : (seen.add(s.width!), true)))
    .map((s) => `${s.url} ${s.width}w`)
  return parts.length > 1 ? parts.join(', ') : undefined
}

interface Props {
  media?: unknown
  alt?: string
  sizes?: string
  priority?: boolean
  className?: string
  fallbackClassName?: string
  width?: number
  height?: number
}

/**
 * Converts a media URL from the S3/R2 storage adapter into a path for the
 * /api/media-proxy route. The S3 adapter generates URLs like
 *   https://<r2-endpoint>/<bucket>/<key>
 * so we strip the endpoint+bucket prefix and return just the <key>.
 */
function r2KeyFromUrl(url: string): string | null {
  try {
    const u = new URL(url)
    const parts = u.pathname.split('/').filter(Boolean)
    if (parts.length < 2) return null // need at least /<bucket>/<key>
    return parts.slice(1).join('/')
  } catch {
    return null
  }
}

/**
 * Plain  with a real .webp/.avif src, srcset, explicit dimensions, lazy loading and alt text.
 * When an editor has not uploaded an image yet it renders a neutral brand gradient, never a broken image.
 *
 * Images are served through the /api/media-proxy route so that the Next.js
 * server (which holds the R2 credentials) fetches from the private bucket and
 * streams it to the browser. Direct browser access to R2 endpoints is
 * unreliable because R2 buckets are private by default — this is what causes
 * images to vanish after revalidation/redeploy.
 */
export function CmsImage({ media, alt, sizes = '100vw', priority, className, fallbackClassName, width, height }: Props) {
  if (!isMedia(media) || !media.url) {
    return <div aria-hidden="true" className={cn('bg-gradient-to-br from-join-soft to-brand-orange-soft', fallbackClassName || className)} />
  }

  // Serve via Next.js proxy instead of a direct R2 URL.
  const proxyKey = r2KeyFromUrl(media.url)
  const src = proxyKey ? `/api/media-proxy/${proxyKey}` : media.url
  const w = width || media.width || 1200
  const h = height || media.height || 800
  return (
    <img
      src={src}
      srcSet={buildSrcSet(media)}
      sizes={sizes}
      alt={alt ?? media.alt ?? ''}
      width={w}
      height={h}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      {...(priority ? { fetchPriority: 'high' as const } : {})}
    />
  )
}
