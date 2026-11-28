'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface VisuallyHiddenProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
  className?: string
}

/**
 * VisuallyHidden - Hides content visually but keeps it accessible to screen readers.
 */
export const VisuallyHidden: React.FC<VisuallyHiddenProps> = ({
  children,
  className,
}) => {
  return (
    <span
      className={cn(
        'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-orange focus:text-white focus:rounded-lg focus:font-bold',
        className,
      )}
    >
      {children}
    </span>
  )
}

VisuallyHidden.displayName = 'VisuallyHidden'
