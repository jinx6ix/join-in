'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  background?: 'white' | 'warm' | 'green' | 'orange' | 'transparent'
  bordered?: boolean
  className?: string
}

/**
 * Section - Full-width section with consistent vertical padding
 * and optional background color.
 */
export const Section: React.FC<SectionProps> = ({
  children,
  padding = 'md',
  background = 'transparent',
  bordered = false,
  className,
}) => {
  const paddingClasses = {
    none: 'py-0',
    sm: 'py-12',
    md: 'py-16 sm:py-24',
    lg: 'py-24 sm:py-32 lg:py-40',
    xl: 'py-32 sm:py-40 lg:py-48',
  }

  const backgroundClasses = {
    white: 'bg-white',
    warm: 'bg-brand-warm-bg',
    green: 'bg-brand-green',
    orange: 'bg-brand-orange',
    transparent: 'bg-transparent',
  }

  return (
    <section
      className={cn(
        paddingClasses[padding],
        backgroundClasses[background],
        bordered && 'border-y border-brand-border',
        className,
      )}
    >
      {children}
    </section>
  )
}

Section.displayName = 'Section'
