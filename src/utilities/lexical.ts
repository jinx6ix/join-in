/** Plain-text extraction from Lexical rich text (for JSON-LD answers and word counts). */
export function lexicalToText(node: any): string {
  if (!node) return ''
  if (typeof node === 'string') return node
  if (node.root) return lexicalToText(node.root)
  const own = typeof node.text === 'string' ? node.text : ''
  const kids = Array.isArray(node.children) ? node.children.map(lexicalToText) : []
  const sep = ['paragraph', 'heading', 'listitem', 'quote'].includes(node.type) ? ' ' : ''
  return (own + kids.join(node.type === 'root' || node.type === 'list' ? ' ' : '') + sep).replace(/\s+/g, ' ').trim()
}

/** Build a minimal Lexical document from paragraphs (used by the content seed). */
export function lexicalFromParagraphs(paragraphs: string[]): any {
  return lexicalDoc(paragraphs.map((t) => ({ type: 'p', text: t })))
}

export type LexBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }

const textNode = (text: string) => ({ type: 'text', version: 1, text, format: 0, detail: 0, mode: 'normal', style: '' })
const base = { direction: 'ltr', format: '', indent: 0, version: 1 }

export function lexicalDoc(blocks: LexBlock[]): any {
  const children = blocks.map((b) => {
    if (b.type === 'p') return { ...base, type: 'paragraph', children: [textNode(b.text)], textFormat: 0, textStyle: '' }
    if (b.type === 'h3') return { ...base, type: 'heading', tag: 'h3', children: [textNode(b.text)] }
    return {
      ...base,
      type: 'list',
      listType: b.type === 'ul' ? 'bullet' : 'number',
      start: 1,
      tag: b.type === 'ul' ? 'ul' : 'ol',
      children: b.items.map((t, i) => ({ ...base, type: 'listitem', value: i + 1, children: [textNode(t)] })),
    }
  })
  return { root: { ...base, type: 'root', children } }
}

export const wordCount = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0)
