'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string | number
  height?: string | number
  className?: string
}

/**
 * Skeleton - Loading placeholder for content that is fetching.
 */
export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = '1em',
  className,
}) => {
  return (
    <div
      className={cn(
        'animate-pulse bg-brand-border rounded',
        className,
      )}
      style={{ width, height }}
      aria-hidden="true"
    />
  )
}

Skeleton.displayName = 'Skeleton'
