/**
 * SkipLink provides a skip-to-content link at the top of the page.
 * Fixes SAGE: Accessibility for Agents (80/100) - missing skip-to-content link.
 * Also helps keyboard-only users navigate directly to main content.
 */
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-orange focus:text-white focus:rounded-lg focus:font-bold"
    >
      Skip to main content
    </a>
  )
}
