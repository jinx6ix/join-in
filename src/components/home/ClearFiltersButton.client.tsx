'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import React from 'react'

export function ClearFiltersButton() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleClear = () => {
    router.push(window.location.pathname)
  }

  return (
    <button
      onClick={handleClear}
      className="mt-4 inline-block text-brand-orange font-semibold hover:underline"
    >
      Clear filters
    </button>
  )
}
