'use client'

import { useEffect } from 'react'

import { defaultTheme, themeLocalStorageKey } from '../ThemeSelector/types'

export const InitTheme: React.FC = () => {
  useEffect(() => {
    (function () {
      function getImplicitPreference() {
        var mediaQuery = '(prefers-color-scheme: dark)'
        var mql = window.matchMedia(mediaQuery)
        var hasImplicitPreference = typeof mql.matches === 'boolean'

        if (hasImplicitPreference) {
          return mql.matches ? 'dark' : 'light'
        }

        return null
      }

      function themeIsValid(theme: string) {
        return theme === 'light' || theme === 'dark'
      }

      var themeToSet = defaultTheme
      var preference = window.localStorage.getItem(themeLocalStorageKey)

      if (preference && themeIsValid(preference)) {
        themeToSet = preference
      } else {
        var implicitPreference = getImplicitPreference()

        if (implicitPreference) {
          themeToSet = implicitPreference
        }
      }

      document.documentElement.setAttribute('data-theme', themeToSet)
    })()
  }, [])

  return null
}
