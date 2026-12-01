import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3'

const s3Client = new S3Client({
  endpoint: process.env.S3_ENDPOINT || '',
  region: process.env.S3_REGION || 'auto',
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
  },
})

const BUCKET = process.env.S3_BUCKET || ''

export const dynamic = 'force-dynamic'
export const revalidate = 0

/**
 * Server-side proxy for R2/S3 media files.
 *
 * Payload's built-in `/api/media/file/:filename` route reads from the local
 * filesystem (`fsPromises.stat`), which does not work with the S3/R2 storage
 * adapter. Direct browser access to R2 endpoints is unreliable because R2
 * buckets are private by default. This route lets the Next.js server (which
 * holds the R2 credentials) fetch the object and stream it to the browser.
 *
 * Path: /api/media-proxy/<r2-key>
 *   e.g. /api/media-proxy/safari-vehicles/folder/image.webp
 */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params
  const key = path.join('/')

  if (!key || !BUCKET) {
    return new Response('Not found', { status: 404 })
  }

  try {
    const command = new GetObjectCommand({
      Bucket: BUCKET,
      Key: key,
    })

    const response = await s3Client.send(command)

    if (!response.Body) {
      return new Response('Not found', { status: 404 })
    }

    return new Response(response.Body as unknown as BodyInit, {
      status: 200,
      headers: {
        'Content-Type': response.ContentType || 'application/octet-stream',
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  } catch (err) {
    console.error('[media-proxy] error fetching', key, err)
    return new Response('Not found', { status: 404 })
  }
}
