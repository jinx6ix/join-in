import { cache } from 'react'
import { draftMode } from 'next/headers'

import { getPayloadServer } from '@/utilities/payloadServer'

/** Load a CMS page by slug (published only, unless draft preview is on). */
export const getCmsPage = cache(async (slug: string) => {
  let draft = false
  try {
    draft = (await draftMode()).isEnabled
  } catch {}
  const payload = await getPayloadServer()
  const res = await payload.find({
    collection: 'pages',
    draft,
    limit: 1,
    pagination: false,
    depth: 2,
    overrideAccess: true,
    where: { and: [{ slug: { equals: slug } }, ...(draft ? [] : [{ _status: { equals: 'published' } }])] },
  })
  return (res.docs[0] as any) || null
})
