import { NextResponse } from 'next/server'

import { getTourBySlug } from '@/lib/tours'

export const dynamic = 'force-dynamic'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ tourType: string; slug: string }> },
) {
  try {
    const { tourType, slug } = await params
    if (tourType !== 'join-in' && tourType !== 'budget') {
      return NextResponse.json({ error: 'Invalid tour type' }, { status: 400 })
    }
    const tour = await getTourBySlug(slug, tourType as 'join-in' | 'budget')
    if (!tour) {
      return NextResponse.json({ error: 'Tour not found' }, { status: 404 })
    }
    return NextResponse.json(tour)
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load tour' },
      { status: 500 },
    )
  }
}
