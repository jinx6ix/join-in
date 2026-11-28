'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  variant?: 'default' | 'outlined' | 'elevated' | 'ghost'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  hoverable?: boolean
  className?: string
}

/**
 * Card - Consistent card component with optional hover effects.
 */
export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  hoverable = false,
  className,
}) => {
  const paddingClasses = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  const variantClasses = {
    default: 'bg-white border border-brand-border',
    outlined: 'bg-white border-2 border-brand-orange',
    elevated: 'bg-white border border-brand-border shadow-sm',
    ghost: 'bg-brand-warm-bg border border-transparent',
  }

  return (
    <div
      className={cn(
        'rounded-xl overflow-hidden transition-all duration-300',
        hoverable && 'hover:shadow-xl hover:shadow-brand-orange/10',
        variantClasses[variant],
        paddingClasses[padding],
        className,
      )}
    >
      {children}
    </div>
  )
}

Card.displayName = 'Card'
