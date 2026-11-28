# JaeTravel Expeditions Design System

## Overview

Centralized design system for the JaeTravel Expeditions website (joininsafaris.com). All visual tokens, components, and conventions are defined here to ensure consistency across the entire application.

## Brand Palette

All colors are defined as CSS custom properties in `src/app/(frontend)/globals.css` and mapped into Tailwind CSS v4 via `@theme inline`.

| Token | Value | Usage |
|-------|-------|-------|
| `--brand-orange` | `#F5820B` | Primary actions, CTAs, accents |
| `--brand-orange-hover` | `#DB6D00` | CTA hover states |
| `--brand-orange-soft` | `#FFF0DF` | Subtle backgrounds, badges |
| `--brand-orange-dark` | `#C66A00` | Darker variant for contrast |
| `--brand-green` | `#17321D` | Secondary actions, trust elements |
| `--brand-green-light` | `#24472C` | Green hover states |
| `--brand-green-soft` | `#EAF0E8` | Green-tinted backgrounds |
| `--brand-charcoal` | `#171717` | Headings, body text, dark surfaces |
| `--brand-white` | `#FFFFFF` | Cards, surfaces, search panel |
| `--brand-warm-bg` | `#FAF7F0` | Page background, section backgrounds |
| `--brand-cream` | `#FFF8ED` | Soft accent backgrounds |
| `--brand-border` | `#E9E4DB` | Borders, dividers |
| `--brand-border-strong` | `#D9D1C5` | Stronger borders, input borders |
| `--brand-muted` | `#666666` | Secondary text, captions |

## Typography

| Element | Font Family | Size | Usage |
|---------|-------------|------|-------|
| H1 | Manrope | `clamp(2.6rem, 6vw, 4.2rem)` | Page headings, hero titles |
| H2 | Manrope | `clamp(1.8rem, 4vw, 3rem)` | Section headings |
| H3 | Manrope | `clamp(1.4rem, 3vw, 2.2rem)` | Subsection headings |
| Body | Inter | `1rem (16px)` | Body copy, paragraphs |
| Supporting | Inter | `0.875rem (14px)` | Captions, small copy |
| Labels | Inter | `0.75rem (12px)` | Form labels, field labels |

## Spacing System

| Token | Value | Usage |
|-------|-------|-------|
| `--space-4` | 4px | Tight element spacing |
| `--space-8` | 8px | Component internal padding |
| `--space-12` | 12px | Small gaps |
| `--space-16` | 16px | Standard gap |
| `--space-20` | 20px | Comfortable gap |
| `--space-24` | 24px | Section component spacing |
| `--space-32` | 32px | Container side padding (desktop) |
| `--space-40` | 40px | Large component spacing |
| `--space-48` | 48px | Section padding (tablet) |
| `--space-64` | 64px | Section padding (desktop) |
| `--space-80` | 80px | Extra large section padding |
| `--space-96` | 96px | Maximum section spacing |

### Section Padding Guidelines

- Mobile: 36px vertically
- Tablet: 48px vertically
- Desktop: 64px vertically

## Container

| Property | Value |
|----------|-------|
| Max width | 1280px |
| Desktop side padding | 32px |
| Tablet side padding | 24px |
| Mobile side padding | 16px |

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-small` | 8px | Small elements, badges |
| `--radius-medium` | 12px | Buttons, inputs |
| `--radius-large` | 18px | Cards, panels |
| `--radius-card` | 20px | Large cards, search panel |

## Icon Library: Lucide React

All interface icons use Lucide React through the centralized registry at `src/components/icons/icon-registry.ts`.

### Icon Registry

- **File:** `src/components/icons/icon-registry.ts`
- **Icon component:** `src/components/icons/Icon.tsx`
- **Re-exports:** `src/components/icons/index.ts`

### Conventions

- **Stroke width:** 1.752 on all icons
- **Sizes:** xs (14px), sm (16px), md (20px), lg (24px), xl (32px)
- **Decorative icons:** `aria-hidden="true"` unless they convey meaning
- **Icon-only buttons:** Must have `aria-label` for accessibility
- **No emoji** or Unicode symbols as interface icons
- **Unknown icon names:** Fall back safely (render null with console warning)

### Icon Categories

Navigation, Travel/Tours, Benefits/Trust, Accessibility, Content/SEO, Contact, Carousel, Forms

## Components

### Design System (`src/components/design-system/`)

Container, Section, SectionHeading, Stack, Inline, Grid, Card, Surface, Divider, Badge, Eyebrow, TextLink, Skeleton, EmptyState, ErrorState, VisuallyHidden, FocusRing

### Hero Components (`src/components/hero/`)

HeroCarousel, HeroSlide, HeroCarouselControls, HeroSearchPanel

### SEO Components (`src/components/seo/`)

SkipLink, StructuredData, SEOContentSection, VoiceReadySection, WebMCP, AnswerSection, ComparisonTable, DefinitionList, Breadcrumbs

## Installation

No new design system dependencies required. Uses existing:
- Tailwind CSS v4
- Lucide React (already installed)
- Next.js 16 Image component

## File Structure

```
src/components/
├── design-system/          # Base design tokens and primitives
├── hero/                   # Hero carousel and search panel
├── icons/                  # Centralized icon registry
│   ├── Icon.tsx            # Icon component wrapper
│   ├── icon-registry.ts    # Centralized typed registry
│   └── index.ts            # Re-exports
├── seo/                    # SEO and structured data components
└── ui/                     # shadcn/ui primitives (selective)
```

## Usage Guidelines

1. **Always use the Icon component** — never import Lucide icons directly
2. **Use semantic color tokens** — never hardcode hex values in components
3. **Use the spacing scale** — consistent spacing across components
4. **Follow section padding guidelines** — mobile/tablet/desktop breakpoints
5. **Use clamp() for responsive typography** — fluid type scales
6. **Decorative icons must have `aria-hidden="true"`** — accessibility first