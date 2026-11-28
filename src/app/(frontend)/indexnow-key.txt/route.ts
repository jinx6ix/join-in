export const dynamic = 'force-static'

/** IndexNow ownership key file. Set INDEXNOW_KEY in the environment to enable instant indexing pings. */
export async function GET() {
  const key = process.env.INDEXNOW_KEY
  return key ? new Response(key, { headers: { 'Content-Type': 'text/plain' } }) : new Response('Not found', { status: 404 })
}
