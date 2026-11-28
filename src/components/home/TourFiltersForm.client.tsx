'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import React from 'react'

import { cn } from '@/utilities/ui'

interface TourFiltersFormProps {
  current: Record<string, string | undefined>
  total: number
}

const DURATION_OPTIONS = [
  { label: '1–3 days', value: '1-3' },
  { label: '4–7 days', value: '4-7' },
  { label: '8+ days', value: '8+' },
] as const

const PRICE_OPTIONS = [
  { label: 'Under $500', max: 500 },
  { label: '$500 – $1,000', min: 500, max: 1000 },
  { label: '$1,000 – $2,000', min: 1000, max: 2000 },
  { label: '$2,000+', min: 2000 },
] as const

const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: low to high', value: 'price-asc' },
  { label: 'Price: high to low', value: 'price-desc' },
  { label: 'Duration: short to long', value: 'duration-asc' },
  { label: 'Duration: long to short', value: 'duration-desc' },
  { label: 'Next departure', value: 'departure-asc' },
] as const

export function TourFiltersForm({ current, total }: TourFiltersFormProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const setParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set(key, value)
    else params.delete(key)
    router.push(`?${params.toString()}`)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const params = new URLSearchParams()
    for (const [key, value] of formData.entries()) {
      if (value) params.set(key as string, value as string)
    }
    router.push(`?${params.toString()}`)
  }

  return (
    <div className="mb-10 bg-white border border-brand-border rounded-xl p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-end gap-4">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-4 items-end w-full"
        >
          <div className="flex-1 min-w-[180px]">
            <label className="block text-xs font-semibold text-brand-charcoal mb-1 uppercase tracking-wider">
              Destination
            </label>
            <select
              name="destination"
              defaultValue={current.destination || ''}
              className="w-full px-3 py-2.5 rounded-lg border border-brand-border bg-white text-brand-charcoal focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none"
            >
              <option value="">Any destination</option>
              <option value="maasai-mara">Maasai Mara</option>
              <option value="amboseli">Amboseli</option>
              <option value="lake-nakuru">Lake Nakuru</option>
              <option value="tsavo">Tsavo</option>
              <option value="samburu">Samburu</option>
              <option value="lake-naivasha">Lake Naivasha</option>
            </select>
          </div>
          <div className="flex-1 min-w-[180px]">
            <label className="block text-xs font-semibold text-brand-charcoal mb-1 uppercase tracking-wider">
              Departure date
            </label>
            <input
              name="departureDate"
              type="date"
              defaultValue={current.departureDate || ''}
              className="w-full px-3 py-2.5 rounded-lg border border-brand-border bg-white text-brand-charcoal focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none"
            />
          </div>
          <div className="flex-1 min-w-[160px]">
            <label className="block text-xs font-semibold text-brand-charcoal mb-1 uppercase tracking-wider">
              Duration
            </label>
            <select
              name="duration"
              defaultValue={current.duration || ''}
              className="w-full px-3 py-2.5 rounded-lg border border-brand-border bg-white text-brand-charcoal focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none"
            >
              <option value="">Any duration</option>
              {DURATION_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1 min-w-[160px]">
            <label className="block text-xs font-semibold text-brand-charcoal mb-1 uppercase tracking-wider">
              Price max
            </label>
            <select
              name="maxPrice"
              defaultValue={current.maxPrice != null ? String(current.maxPrice) : ''}
              className="w-full px-3 py-2.5 rounded-lg border border-brand-border bg-white text-brand-charcoal focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none"
            >
              <option value="">Any price</option>
              {PRICE_OPTIONS.map((o) => {
                const max = 'max' in o ? (o as { max: number }).max : (o as { min: number }).min
                return (
                  <option key={o.label} value={String(max)}>
                    {o.label}
                  </option>
                )
              })}
            </select>
          </div>
          <button
            type="submit"
            className="bg-brand-orange text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-brand-orange-dark transition-colors whitespace-nowrap"
          >
            Apply filters
          </button>
        </form>

        <div className="flex-1 sm:flex-none sm:w-full border-t border-brand-border pt-4 sm:border-t-0 sm:border-l border-brand-border sm:pt-0 sm:pl-4 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-brand-charcoal mb-1 uppercase tracking-wider">
              Sort by
            </label>
            <select
              defaultValue={current.sort || 'featured'}
              className="w-full px-3 py-2.5 rounded-lg border border-brand-border bg-white text-brand-charcoal focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none"
              onChange={(e) => setParam('sort', e.target.value)}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <p className="text-sm text-brand-muted">
            Showing {Math.min(((current.page as unknown as number) || 1) * 12, total)} of{' '}
            {total} results
          </p>
        </div>
      </div>
    </div>
  )
}
