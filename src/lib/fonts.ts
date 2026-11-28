// Font configuration using CSS @import for Google Fonts.
// next/font/google is incompatible with this Next.js 16 Turbopack setup
// (it tries to resolve @vercel/turbopack-next/internal/font/google/font which doesn't exist).
//
// Fonts are loaded via @import in globals.css and applied through CSS variables.

export const manropeVariable = '--font-manrope'
export const interVariable = '--font-inter'

export const fontManrope = 'var(--font-manrope)'
export const fontInter = 'var(--font-inter)'
