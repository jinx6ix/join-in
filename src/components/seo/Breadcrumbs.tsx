import Link from 'next/link'
import React from 'react'

import { ChevronRight } from 'lucide-react'

export interface Crumb {
  name: string
  url: string
}

/** Visible breadcrumb trail (server component). The matching BreadcrumbList JSON-LD is emitted by the page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="container mx-auto px-4 pt-4 text-sm text-brand-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={item.url} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
              {last ? (
                <span aria-current="page" className="font-semibold text-brand-charcoal">
                  {item.name}
                </span>
              ) : (
                <Link href={item.url} className="text-join-orange-dark hover:underline">
                  {item.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
