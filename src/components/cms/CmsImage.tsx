import React from 'react'

import { cn } from '@/utilities/ui'

type SizeEntry = { url?: string | null; width?: number | null; height?: number | null }
export interface MediaDoc {
  filename?: string | null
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
 * Plain <img> with a real .webp/.avif src, srcset, explicit dimensions, lazy loading and alt text.
 * When an editor has not uploaded an image yet it renders a neutral brand gradient, never a broken image.
 */
export function CmsImage({ media, alt, sizes = '100vw', priority, className, fallbackClassName, width, height }: Props) {
  if (!isMedia(media) || !media.url) {
    return <div aria-hidden="true" className={cn('bg-gradient-to-br from-join-soft to-brand-orange-soft', fallbackClassName || className)} />
  }

  // Serve media through Next.js / Payload's /api/media/file/<filename> proxy rather than
  // linking straight to the R2/S3 endpoint. The Next.js server holds the storage
  // credentials and can fetch from a private bucket, so browsers never need direct
  // (and potentially unsigned / private-bucket-blocked) access to R2.
  // Falls back to media.url when no filename is available (e.g. a raw URL string).
  const src = media.filename ? `/api/media/file/${String(media.filename)}` : media.url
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
