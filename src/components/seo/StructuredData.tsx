import React from 'react'

/**
 * Server-rendered JSON-LD. The markup is in the initial HTML response, so crawlers,
 * answer engines and the SAGE audit see it without running JavaScript.
 * Multiple schema objects are merged into a single @graph.
 */
export function StructuredData({ schemas }: { schemas: (object | null | undefined)[] }) {
  const nodes = schemas
    .filter((s): s is Record<string, unknown> => Boolean(s))
    .map((s) => {
      const { ['@context']: _ctx, ...rest } = s as Record<string, unknown>
      return rest
    })
  if (!nodes.length) return null
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(
    /</g,
    '\\u003c',
  )
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
