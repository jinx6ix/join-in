'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
  variant?: 'orange' | 'green' | 'charcoal' | 'muted' | 'white'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

/**
 * Badge - Small label for categorization or status.
 */
export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'orange',
  size = 'md',
  className,
}) => {
  const variantClasses = {
    orange: 'bg-brand-orange text-white',
    green: 'bg-brand-green text-white',
    charcoal: 'bg-brand-charcoal text-white',
    muted: 'bg-brand-muted text-white',
    white: 'bg-white text-brand-charcoal border border-brand-border',
  }

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-1',
    md: 'text-xs px-2.5 py-1.5',
    lg: 'text-sm px-3 py-2',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-bold uppercase tracking-wider',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </span>
  )
}

Badge.displayName = 'Badge'
