'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface FocusRingProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
}

/**
 * FocusRing - Wraps an interactive element to enhance its focus indicator.
 */
export const FocusRing: React.FC<FocusRingProps> = ({
  children,
  className,
}) => {
  return (
    <div className={cn('focus-within:outline-none focus-within:ring-2 focus-within:ring-brand-orange focus-within:ring-offset-2', className)}>
      {children}
    </div>
  )
}

FocusRing.displayName = 'FocusRing'
