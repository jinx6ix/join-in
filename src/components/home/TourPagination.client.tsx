'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import React from 'react'

import { cn } from '@/utilities/ui'

interface TourPaginationProps {
  page: number
  totalPages: number
}

export function TourPagination({ page, totalPages }: TourPaginationProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const setPage = (n: number) => {
    const params = new URLSearchParams(searchParams.toString())
    if (n === 1) params.delete('page')
    else params.set('page', String(n))
    router.push(`?${params.toString()}`)
  }

  return (
    <nav className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
      <div className="text-brand-muted">
        Page {page} of {totalPages}
      </div>
      <div className="flex gap-2">
        {page > 1 && (
          <button
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 rounded-lg border border-brand-border bg-white text-brand-charcoal hover:bg-brand-cream transition-colors"
          >
            Previous
          </button>
        )}
        {[...Array(totalPages).keys()].map((i) => {
          const n = i + 1
          if (n !== 1 && n !== totalPages && Math.abs(n - page) > 2) return null
          return (
            <button
              key={n}
              onClick={() => setPage(n)}
              className={cn(
                'w-9 h-9 rounded-lg border text-brand-charcoal font-medium transition-colors',
                n === page
                  ? 'bg-brand-orange border-brand-orange text-white'
                  : 'border-brand-border bg-white hover:bg-brand-cream',
              )}
            >
              {n}
            </button>
          )
        })}
        {page < totalPages && (
          <button
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 rounded-lg border border-brand-border bg-white text-brand-charcoal hover:bg-brand-cream transition-colors"
          >
            Next
          </button>
        )}
      </div>
    </nav>
  )
}
