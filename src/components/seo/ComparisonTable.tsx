'use client'

export interface ComparisonRow {
  label: string
  values: string[]
}

export interface ComparisonTableProps {
  title: string
  columns: string[]
  rows: ComparisonRow[]
  caption?: string
}

/**
 * ComparisonTable renders semantic <table> with <thead>/<tbody>.
 * Fixes SAGE: Answer Targeting & Snippets (0/100) - comparison tables for table featured snippets.
 * Also helps Citability & Answer-Readiness - tables with headers are excellent for structured data extraction.
 */
export function ComparisonTable({ title, columns, rows, caption }: ComparisonTableProps) {
  return (
    <div className="mb-8">
      {title && (
        <h3 className="font-heading text-xl font-bold text-brand-charcoal mb-4">
          {title}
        </h3>
      )}
      {caption && (
        <caption className="text-brand-muted text-sm mb-2">{caption}</caption>
      )}
      <table className="w-full border-collapse border border-brand-border">
        <thead>
          <tr className="bg-brand-charcoal text-white">
            <th className="px-4 py-3 text-left text-sm font-semibold border-b border-brand-border">
              Feature
            </th>
            {columns.map((col, i) => (
              <th
                key={i}
                className="px-4 py-3 text-left text-sm font-semibold border-b border-brand-border text-center"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={`border-b border-brand-border ${i % 2 === 0 ? 'bg-brand-cream/30' : 'bg-white'}`}>
              <td className="px-4 py-3 text-sm font-semibold text-brand-charcoal">
                {row.label}
              </td>
              {row.values.map((val, j) => (
                <td key={j} className="px-4 py-3 text-sm text-brand-muted text-center">
                  {val}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
