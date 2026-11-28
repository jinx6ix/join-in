'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface ErrorStateProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  title?: string
  description?: string
  action?: React.ReactNode
  className?: string
}

/**
 * ErrorState - Displayed when an error occurs.
 */
export const ErrorState: React.FC<ErrorStateProps> = ({
  children,
  title,
  description,
  action,
  className,
}) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-20 text-center text-brand-orange',
        className,
      )}
    >
      {children}
      {title && (
        <h3 className="font-heading font-bold text-brand-charcoal mb-2">
          {title}
        </h3>
      )}
      {description && (
        <p className="text-brand-muted text-sm leading-relaxed max-w-md mx-auto mb-6">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

ErrorState.displayName = 'ErrorState'
