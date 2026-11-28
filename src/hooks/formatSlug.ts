import type { FieldHook } from 'payload'

export const slugify = (s: string): string =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')

/** Keyword-rich slugs: use the typed slug, else the focus keyword, else the title/name. */
export const slugHook =
  (fallbackField = 'title'): FieldHook =>
  ({ value, data }) => {
    const source = value || data?.seoExtras?.focusKeyword || data?.[fallbackField] || ''
    return typeof source === 'string' ? slugify(source) : value
  }
