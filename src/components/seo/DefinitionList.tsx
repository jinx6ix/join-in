'use client'

/**
 * DefinitionList renders <dl>/<dt>/<dd> definition lists.
 * Fixes SAGE: Citability & Answer-Readiness (50/100) - missing definition lists
 * which are highly extractable by LLMs.
 */
export interface DefinitionListItem {
  term: string
  definition: string
}

export interface DefinitionListProps {
  items: DefinitionListItem[]
  title?: string
  className?: string
}

export function DefinitionList({ items, title, className }: DefinitionListProps) {
  return (
    <div className={className}>
      {title && (
        <h3 className="font-heading text-xl font-bold text-brand-charcoal mb-4">
          {title}
        </h3>
      )}
      <dl className="space-y-4">
        {items.map((item, i) => (
          <div key={i} className="flex flex-col sm:flex-row sm:items-start sm:gap-4">
            <dt
              className="font-semibold text-brand-orange text-sm sm:w-1/3 uppercase tracking-wider"
            >
              {item.term}
            </dt>
            <dd className="text-brand-charcoal text-sm leading-relaxed sm:w-2/3">
              {item.definition}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
