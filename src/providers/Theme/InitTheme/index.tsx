'use client'

import { useEffect } from 'react'

import { defaultTheme } from '../ThemeSelector/types'

export const InitTheme: React.FC = () => {
  useEffect(() => {
    // Light theme only — dark mode removed
    document.documentElement.setAttribute('data-theme', defaultTheme)
  }, [])

  return null
}
