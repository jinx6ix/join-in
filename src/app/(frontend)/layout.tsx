import type { Metadata, Viewport } from 'next'
import { draftMode } from 'next/headers'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { SkipLink } from '@/components/seo/SkipLink'
import { StructuredData } from '@/components/seo/StructuredData'
import { WebMCPRegistry } from '@/components/seo/WebMCP'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { organizationSchema, webSiteSchema } from '@/lib/seo/schema-enhanced'
import { buildMetadata } from '@/lib/seo/metadata'
import { getSite } from '@/lib/site'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { cn } from '@/utilities/ui'
import { interVariable, manropeVariable } from '@/lib/fonts'

import './globals.css'

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#F58220' }

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return buildMetadata(site, {
    title: `${site.name} | Join-in & Budget Safaris Kenya`,
    description: site.description || `${site.name} join-in and budget safari tours across Kenya and East Africa.`,
    path: '/',
  })
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [{ isEnabled }, site] = await Promise.all([draftMode(), getSite()])
  return (
    <html className={cn(interVariable, manropeVariable)} lang="en" suppressHydrationWarning>
      <head>
        <InitTheme />
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM site guide" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body>
        <SkipLink />
        <WebMCPRegistry />
        <StructuredData schemas={[organizationSchema(site), webSiteSchema(site)]} />
        <Providers>
          <AdminBar adminBarProps={{ preview: isEnabled }} />
          <Header />
          <main id="main-content" tabIndex={-1} className="text-join-ink">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
