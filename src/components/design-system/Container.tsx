'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  fullWidth?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
}

/**
 * Container - Centers content with responsive max-width.
 * Use for page-level content containers.
 */
export const Container: React.FC<ContainerProps> = ({
  children,
  fullWidth = false,
  padding = 'md',
  className,
}) => {
  const paddingClasses = {
    none: 'px-0',
    sm: 'px-4',
    md: 'px-6',
    lg: 'px-8',
    xl: 'px-10',
  }

  return (
    <div
      className={cn(
        'mx-auto',
        fullWidth ? 'w-full' : 'max-w-7xl',
        paddingClasses[padding],
        className,
      )}
    >
      {children}
    </div>
  )
}

Container.displayName = 'Container'
