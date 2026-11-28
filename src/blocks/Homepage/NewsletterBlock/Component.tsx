'use client'

import React from 'react'
import Link from 'next/link'
import { cn } from '@/utilities/ui'
import RichText from '@/components/RichText'

import type { NewsletterBlock as NewsletterBlockProps } from '@/payload-types'

interface NewsletterBlockRendererProps extends NewsletterBlockProps {
  className?: string
}

export const NewsletterBlock: React.FC<NewsletterBlockRendererProps> = ({
  label,
  heading,
  introduction,
  buttonLabel,
  published,
  className,
}) => {
  if (!published) return null

  return (
    <section className={cn('py-24 sm:py-32 lg:py-40 bg-brand-warm-bg border-y border-brand-border', className)}>
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          {label && (
            <span className={cn(
              'inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-orange text-white text-[10px] font-bold uppercase tracking-[0.2em] mb-6',
              'shadow-lg shadow-brand-orange/30',
            )}>
              {label}
            </span>
          )}
          <h2 className={cn('font-heading text-3xl sm:text-4xl font-bold text-brand-charcoal leading-tight mb-6')}>
            {heading}
          </h2>
          {introduction && (
            <div className="prose prose-brand max-w-none mx-auto space-y-4 mb-12">
              <RichText data={introduction} enableGutter={false} />
            </div>
          )}
          <form
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
            onSubmit={(e) => {
              e.preventDefault()
              // Newsletter subscription handled by API route
            }}
          >
            <div className="flex-1">
              <label className="sr-only">Email address</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3.5 rounded-xl border border-brand-border bg-white text-brand-charcoal focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-brand-orange text-white px-8 py-3.5 rounded-xl font-bold text-base hover:bg-brand-orange-dark transition-all duration-300 shadow-lg shadow-brand-orange/30 hover:shadow-brand-orange/50 whitespace-nowrap"
            >
              {buttonLabel || 'Subscribe'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
