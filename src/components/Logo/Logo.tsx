import clsx from 'clsx'
import React from 'react'

interface Props {
  className?: string
  white?: boolean
}

export const Logo = (props: Props) => {
  const { className, white } = props
  const textColor = white ? 'text-white' : 'text-brand-charcoal'
  const accentColor = white ? 'text-white' : 'text-brand-orange'

  return (
    <span className={clsx('flex items-center gap-2', className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="8" fill={white ? '#FFFFFF' : '#17321D'} />
        <path
          d="M10 10L16 4L22 10M16 28L10 22M16 28L22 22"
          stroke="#F5820B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <span className={clsx('font-heading text-xl font-bold tracking-tight', textColor)}>
        JaeTravel<span className={accentColor}>Expeditions</span>
      </span>
    </span>
  )
}
