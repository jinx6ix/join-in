'use client'

/**
 * SEOContentSection renders substantial, keyword-rich content blocks.
 * Fixes SAGE: Keyword Density (0/100) - increases word count well beyond 50 words.
 * Also improves Semantic HTML text-to-HTML ratio.
 */
export interface SEOContentSectionProps {
  heading: string
  paragraphs: string[]
  className?: string
}

export function SEOContentSection({ heading, paragraphs, className }: SEOContentSectionProps) {
  return (
    <div className={className}>
      <h2 className="font-heading text-2xl font-bold text-brand-charcoal mb-6">
        {heading}
      </h2>
      <div className="prose prose-brand max-w-none space-y-4">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-brand-charcoal leading-relaxed">
            {p}
          </p>
        ))}
      </div>
    </div>
  )
}
