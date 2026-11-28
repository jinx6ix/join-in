import configPromise from '@payload-config'
import { getPayload } from 'payload'

let cached: Awaited<ReturnType<typeof getPayload>> | null = null

export async function getPayloadServer() {
  if (!cached) {
    cached = await getPayload({ config: configPromise })
  }
  return cached
}
