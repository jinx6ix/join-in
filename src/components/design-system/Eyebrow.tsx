'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface EyebrowProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
  color?: 'orange' | 'green' | 'charcoal' | 'muted'
  className?: string
}

/**
 * Eyebrow - Small uppercase label above a heading.
 */
export const Eyebrow: React.FC<EyebrowProps> = ({
  children,
  color = 'orange',
  className,
}) => {
  const colorClasses = {
    orange: 'text-brand-orange',
    green: 'text-brand-green',
    charcoal: 'text-brand-charcoal',
    muted: 'text-brand-muted',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-brand-orange/10',
        colorClasses[color],
        'text-[10px] font-bold uppercase tracking-[0.2em]',
        'shadow-sm shadow-brand-orange/20',
        className,
      )}
    >
      {children}
    </span>
  )
}

Eyebrow.displayName = 'Eyebrow'
