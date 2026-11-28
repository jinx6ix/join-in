'use client'

import { useEffect } from 'react'

/**
 * WebMCP imperative tools. When a browser exposes navigator.modelContext, AI agents can call these
 * tools to search tours, jump to a section or read the deposit rules. Each tool has a real `execute` handler.
 */
export function WebMCPRegistry() {
  useEffect(() => {
    const mc = (navigator as any)?.modelContext
    if (!mc?.registerTool) return
    const text = (t: string) => ({ content: [{ type: 'text', text: t }] })
    const tools = [
      {
        name: 'searchTours',
        description: 'Search join-in and budget safari tours. Optional filters: destination keyword, tour type (join-in or budget), maximum price per person.',
        inputSchema: { type: 'object', properties: { destination: { type: 'string' }, tourType: { type: 'string', enum: ['join-in', 'budget'] }, maxPrice: { type: 'number' } } },
        async execute(a: any = {}) {
          const q = new URLSearchParams()
          if (a.destination) q.set('destination', a.destination)
          if (a.tourType) q.set('kind', a.tourType)
          if (a.maxPrice) q.set('maxPrice', String(a.maxPrice))
          const res = await fetch(`/api/agent/tours?${q}`)
          return text(JSON.stringify(await res.json()))
        },
      },
      {
        name: 'navigateToSection',
        description: 'Scroll this page to a section by its id, for example faq, departures or pricing.',
        inputSchema: { type: 'object', properties: { section: { type: 'string' } }, required: ['section'] },
        async execute(a: any = {}) {
          const el = document.getElementById(String(a.section || ''))
          el?.scrollIntoView({ behavior: 'smooth' })
          return text(el ? `Scrolled to ${a.section}` : 'Section not found')
        },
      },
      {
        name: 'getPaymentTerms',
        description: 'Explain how deposits and balances work when booking a tour.',
        inputSchema: { type: 'object', properties: {} },
        async execute() {
          const d = await (await fetch('/api/agent/tours')).json()
          return text(`Pay a ${d.depositPercent}% deposit online or by card to confirm. The balance is paid on arrival. Contact: ${d.contact.email}, ${d.contact.phone}. Full terms: /payment-terms`)
        },
      },
    ]
    try {
      tools.forEach((t) => mc.registerTool(t))
    } catch {
      /* already registered */
    }
  }, [])
  return null
}
