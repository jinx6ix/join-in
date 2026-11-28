'use client'

import React from 'react'
import Link from 'next/link'
import { cn } from '@/utilities/ui'
import { Icon } from '@/components/icons/Icon'

import type { SearchBlock as SearchBlockProps } from '@/payload-types'

interface SearchBlockRendererProps extends SearchBlockProps {
  className?: string
}

export const SearchBlock: React.FC<SearchBlockRendererProps> = ({
  label,
  placeholder,
  showDestination = true,
  showDate = true,
  showTravellers = true,
  showTourType = true,
  buttonLabel,
  buttonUrl,
  published,
  className,
}) => {
  if (!published) return null

  return (
    <section
      className={cn(
        'relative -mt-24 sm:-mt-32 z-20 mx-auto',
        className,
      )}
    >
      <div className="container mx-auto px-6">
        <div className={cn(
          'bg-white rounded-[2rem] shadow-2xl border border-brand-border p-4 sm:p-6',
          'flex flex-col sm:flex-row sm:items-end gap-5 max-w-5xl mx-auto',
        )}>
          {label && (
            <div className="flex-1 min-w-[200px]">
              <label className="block text-[10px] font-bold text-brand-charcoal mb-2.5 uppercase tracking-[0.18em] leading-none">
                {label}
              </label>
            </div>
          )}
          {showDestination && (
            <div className="flex-1 min-w-[200px]">
              <label className="block text-[10px] font-bold text-brand-charcoal mb-2.5 uppercase tracking-[0.18em] leading-none">
                Destination
              </label>
              <select
                className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-white text-brand-charcoal focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none cursor-pointer transition-all"
                defaultValue="Any Destination"
              >
                <option>Any Destination</option>
                <option>Maasai Mara</option>
                <option>Amboseli</option>
                <option>Lake Nakuru</option>
                <option>Tsavo</option>
                <option>Samburu</option>
              </select>
            </div>
          )}
          {showDate && (
            <div className="flex-1 min-w-[180px]">
              <label className="block text-[10px] font-bold text-brand-charcoal mb-2.5 uppercase tracking-[0.18em] leading-none">
                Travel Date
              </label>
              <input
                type="date"
                className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-white text-brand-charcoal focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none transition-all"
              />
            </div>
          )}
          {showTravellers && (
            <div className="flex-1 min-w-[160px]">
              <label className="block text-[10px] font-bold text-brand-charcoal mb-2.5 uppercase tracking-[0.18em] leading-none">
                Travellers
              </label>
              <select
                className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-white text-brand-charcoal focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none cursor-pointer transition-all"
                defaultValue="1 Person"
              >
                <option>1 Person</option>
                <option>2 People</option>
                <option>3 People</option>
                <option>4+ People</option>
              </select>
            </div>
          )}
          {showTourType && (
            <div className="flex-1 min-w-[160px]">
              <label className="block text-[10px] font-bold text-brand-charcoal mb-2.5 uppercase tracking-[0.18em] leading-none">
                Tour Type
              </label>
              <select
                className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-white text-brand-charcoal focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none cursor-pointer transition-all"
                defaultValue="All Tours"
              >
                <option>All Tours</option>
                <option>Join-in Tours</option>
                <option>Budget Tours</option>
              </select>
            </div>
          )}
          {buttonLabel && buttonUrl && (
            <button
              className="bg-brand-orange text-white px-8 py-3.5 rounded-xl font-bold text-base hover:bg-brand-orange-dark transition-all duration-300 shadow-lg shadow-brand-orange/30 hover:shadow-brand-orange/50 hover:-translate-y-0.5 whitespace-nowrap"
            >
              {buttonLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
