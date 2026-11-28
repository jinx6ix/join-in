'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface InlineProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  spacing?: 'tight' | 'default' | 'loose'
  wrap?: boolean
  align?: 'start' | 'center' | 'end' | 'baseline'
  justify?: 'start' | 'center' | 'end' | 'between' | 'around'
  className?: string
}

/**
 * Inline - Horizontal row of elements with consistent spacing.
 */
export const Inline: React.FC<InlineProps> = ({
  children,
  spacing = 'default',
  wrap = true,
  align = 'start',
  justify = 'start',
  className,
}) => {
  const spacingClasses = {
    tight: 'gap-3',
    default: 'gap-6',
    loose: 'gap-8 sm:gap-10',
  }

  const alignClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    baseline: 'items-baseline',
  }

  const justifyClasses = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
  }

  return (
    <div
      className={cn(
        'flex flex-row',
        wrap ? 'flex-wrap' : 'flex-nowrap',
        spacingClasses[spacing],
        alignClasses[align],
        justifyClasses[justify],
        className,
      )}
    >
      {children}
    </div>
  )
}

Inline.displayName = 'Inline'
