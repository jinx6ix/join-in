'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical'
  variant?: 'solid' | 'dashed' | 'dotted'
  color?: 'border' | 'muted' | 'orange' | 'green'
  className?: string
}

/**
 * Divider - Visual separator between content sections.
 */
export const Divider: React.FC<DividerProps> = ({
  orientation = 'horizontal',
  variant = 'solid',
  color = 'border',
  className,
}) => {
  const orientationClasses = {
    horizontal: 'h-[1px] w-full',
    vertical: 'w-[1px] h-full',
  }

  const variantClasses = {
    solid: 'border-solid',
    dashed: 'border-dashed',
    dotted: 'border-dotted',
  }

  const colorClasses = {
    border: 'border-brand-border',
    muted: 'border-brand-muted',
    orange: 'border-brand-orange',
    green: 'border-brand-green',
  }

  return (
    <hr
      className={cn(
        orientationClasses[orientation],
        variantClasses[variant],
        colorClasses[color],
        className,
      )}
      aria-hidden="true"
    />
  )
}

Divider.displayName = 'Divider'
