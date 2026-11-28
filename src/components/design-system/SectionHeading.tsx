'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  eyebrow?: string
  eyebrowColor?: 'orange' | 'green' | 'charcoal' | 'muted'
  align?: 'left' | 'center' | 'right'
  className?: string
}

/**
 * SectionHeading - Consistent heading with optional eyebrow label.
 * Ensures proper heading hierarchy and typography.
 */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  children,
  as: Heading = 'h2',
  eyebrow,
  eyebrowColor = 'orange',
  align = 'left',
  className,
}) => {
  const eyebrowClasses = {
    orange: 'text-brand-orange',
    green: 'text-brand-green',
    charcoal: 'text-brand-charcoal',
    muted: 'text-brand-muted',
  }

  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  }

  const Tag = Heading as React.ElementType

  return (
    <div className={cn('mb-8 sm:mb-12', className)}>
      {eyebrow && (
        <span
          className={cn(
            'inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-orange/10',
            eyebrowClasses[eyebrowColor],
            'text-[10px] font-bold uppercase tracking-[0.2em] mb-4',
            'shadow-sm shadow-brand-orange/20',
          )}
        >
          {eyebrow}
        </span>
      )}
      <Tag
        className={cn(
          'font-heading font-bold text-brand-charcoal leading-tight',
          alignClasses[align],
          className,
        )}
      >
        {children}
      </Tag>
    </div>
  )
}

SectionHeading.displayName = 'SectionHeading'
