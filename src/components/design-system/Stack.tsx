'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  spacing?: 'tight' | 'default' | 'loose'
  align?: 'start' | 'center' | 'end' | 'baseline'
  className?: string
}

/**
 * Stack - Vertical stack of elements with consistent spacing.
 */
export const Stack: React.FC<StackProps> = ({
  children,
  spacing = 'default',
  align = 'start',
  className,
}) => {
  const spacingClasses = {
    tight: 'gap-4',
    default: 'gap-6',
    loose: 'gap-8 sm:gap-10',
  }

  const alignClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    baseline: 'items-baseline',
  }

  return (
    <div
      className={cn(
        'flex flex-col',
        spacingClasses[spacing],
        alignClasses[align],
        className,
      )}
    >
      {children}
    </div>
  )
}

Stack.displayName = 'Stack'
