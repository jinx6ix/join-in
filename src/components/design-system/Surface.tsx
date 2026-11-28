'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface SurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  variant?: 'white' | 'warm' | 'green' | 'orange' | 'transparent'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  bordered?: boolean
  className?: string
}

/**
 * Surface - Background surface with optional border and padding.
 */
export const Surface: React.FC<SurfaceProps> = ({
  children,
  variant = 'white',
  padding = 'md',
  bordered = false,
  className,
}) => {
  const paddingClasses = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  const backgroundClasses = {
    white: 'bg-white',
    warm: 'bg-brand-warm-bg',
    green: 'bg-brand-green',
    orange: 'bg-brand-orange',
    transparent: 'bg-transparent',
  }

  return (
    <div
      className={cn(
        'rounded-xl',
        backgroundClasses[variant],
        bordered && 'border border-brand-border',
        paddingClasses[padding],
        className,
      )}
    >
      {children}
    </div>
  )
}

Surface.displayName = 'Surface'
