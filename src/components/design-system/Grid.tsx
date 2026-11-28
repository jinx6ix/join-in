'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  cols?: 1 | 2 | 3 | 4 | 5 | 6
  gap?: 'tight' | 'default' | 'loose'
  className?: string
}

/**
 * Grid - Responsive grid layout.
 * Defaults to 1 col on mobile, scales up on larger breakpoints.
 */
export const Grid: React.FC<GridProps> = ({
  children,
  cols = 3,
  gap = 'default',
  className,
}) => {
  const gapClasses = {
    tight: 'gap-4',
    default: 'gap-6',
    loose: 'gap-8 sm:gap-10',
  }

  const colsMap = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
    6: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
  }

  return (
    <div
      className={cn(
        'grid',
        colsMap[cols],
        gapClasses[gap],
        className,
      )}
    >
      {children}
    </div>
  )
}

Grid.displayName = 'Grid'
