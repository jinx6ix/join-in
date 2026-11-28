'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode
  variant?: 'orange' | 'green' | 'charcoal' | 'muted'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

/**
 * TextLink - Styled text link with hover states.
 */
export const TextLink: React.FC<TextLinkProps> = ({
  children,
  variant = 'orange',
  size = 'md',
  className,
  ...props
}) => {
  const variantClasses = {
    orange: 'text-brand-orange hover:text-brand-orange-dark',
    green: 'text-brand-green hover:text-brand-green-dark',
    charcoal: 'text-brand-charcoal hover:text-brand-orange-dark',
    muted: 'text-brand-muted hover:text-brand-charcoal',
  }

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  }

  return (
    <a
      className={cn(
        'font-semibold transition-colors',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  )
}

TextLink.displayName = 'TextLink'
