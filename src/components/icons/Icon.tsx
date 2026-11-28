'use client'

import * as React from 'react'
import { cn } from '@/utilities/ui'
import {
  ICON_SIZES,
  IconName,
  IconSize,
  KNOWN_ICON_NAMES,
  ICON_STROKE_WIDTH,
} from '@/components/icons/icon-registry'
import * as Lucide from 'lucide-react'

/**
 * Icon - Consistent wrapper for Lucide React icons.
 * Decorative icons are hidden from assistive technology.
 * Icons with ariaLabel are announced to screen readers.
 */
interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName
  size?: IconSize
  ariaLabel?: string
  decorative?: boolean
  className?: string
}

const ICON_MAP: Record<string, React.ElementType> = Lucide as unknown as Record<string, React.ElementType>

export const Icon: React.FC<IconProps> = ({
  name,
  size = 'md',
  ariaLabel,
  decorative = !ariaLabel,
  className,
  ...props
}) => {
  const IconComponent = ICON_MAP[name]

  if (!IconComponent || !KNOWN_ICON_NAMES.includes(name as IconName)) {
    console.warn(`Icon "${name}" not found in registry`)
    return null
  }

  const isDecorative = decorative || !ariaLabel

  return (
    <IconComponent
      strokeWidth={ICON_STROKE_WIDTH}
      aria-hidden={isDecorative}
      aria-label={ariaLabel}
      role={ariaLabel ? 'img' : undefined}
      className={cn(
        ICON_SIZES[size as keyof typeof ICON_SIZES],
        className,
      )}
      {...(ariaLabel ? {} : { focusable: false })}
      {...props}
    />
  )
}

Icon.displayName = 'Icon'
