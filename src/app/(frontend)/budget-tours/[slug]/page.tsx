import type { Metadata } from 'next'

import { TourDetailPage, tourMetadata } from '@/components/tours/TourDetailPage'

export const revalidate = 300
type Args = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  return tourMetadata('budget', (await params).slug)
}

export default async function Page({ params }: Args) {
  return <TourDetailPage kind="budget" slug={(await params).slug} />
}
