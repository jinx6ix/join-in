'use client'

import React, { useMemo, useState } from 'react'

import { budgetUnitPrice, calculatePrice } from '@/lib/booking/pricing'
import { money } from '@/utilities/money'

export interface BookingFormProps {
  kind: 'join-in' | 'budget'
  slug: string
  title: string
  currency: string
  depositPercent: number
  basePrice: number
  childPrice?: number
  singleSupplement?: number
  groupPricing?: { minTravellers?: number | null; pricePerPerson?: number | null }[]
  departures: { id: string; date: string; returnDate?: string; seats: number; price: number }[]
  minTravellers?: number
  maxTravellers?: number
  extras: string[]
  methods: { card: boolean; mpesa: boolean }
  preselectedDeparture?: string
  preselectedDate?: string
  minDate: string
  phone: string
  email: string
  cancelled?: boolean
}

const input = 'mt-1 block w-full rounded-lg border border-join-line bg-white px-3 py-2.5 text-sm focus-visible:outline-2 focus-visible:outline-join-blue'
const label = 'block text-sm font-semibold text-join-ink'

export function BookingForm(p: BookingFormProps) {
  const join = p.kind === 'join-in'
  const noGateway = !p.methods.card && !p.methods.mpesa
  const [departureId, setDeparture] = useState(p.preselectedDeparture || p.departures[0]?.id || '')
  const [date, setDate] = useState(p.preselectedDate || '')
  const [adults, setAdults] = useState(Math.max(1, p.minTravellers || 1))
  const [children, setChildren] = useState(0)
  const [singleRoom, setSingle] = useState(false)
  const [extras, setExtras] = useState<string[]>([])
  const [method, setMethod] = useState<'card' | 'mpesa' | 'invoice'>(p.methods.card ? 'card' : p.methods.mpesa ? 'mpesa' : 'invoice')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(p.cancelled ? 'Payment was cancelled. Your seats are held for a short time: you can try again below.' : '')
  const [message, setMessage] = useState('')

  const dep = p.departures.find((d) => d.id === departureId)
  const travellers = adults + children
  const unit = join ? dep?.price ?? p.basePrice : budgetUnitPrice(p.basePrice, p.groupPricing, travellers)
  const price = useMemo(
    () => calculatePrice({ adults, children, adultUnit: unit, childUnit: join ? undefined : p.childPrice, singleRoom, singleSupplement: p.singleSupplement, depositPercent: p.depositPercent }),
    [adults, children, unit, singleRoom, p.childPrice, p.singleSupplement, p.depositPercent, join],
  )

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setMessage('')
    const f = new FormData(e.currentTarget)
    setBusy(true)
    try {
      const res = await fetch('/api/bookings/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: p.kind,
          slug: p.slug,
          departureId: join ? departureId : undefined,
          travelDate: join ? undefined : date,
          adults,
          children,
          singleRoom,
          extras,
          customer: { name: f.get('name'), email: f.get('email'), phone: f.get('phone'), country: f.get('country') },
          mpesaPhone: f.get('mpesaPhone') || undefined,
          accessibility: f.get('accessibility'),
          notes: f.get('notes'),
          paymentMethod: method,
          acceptTerms: f.get('terms') === 'on',
          website: f.get('website'),
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong. Please try again or call us.')
      if (data.message) setMessage(data.message)
      if (data.redirectUrl) window.location.assign(data.redirectUrl)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_340px]" aria-label={`Book ${p.title}`} {...({ toolname: `book-${p.kind}-tour`, tooldescription: `Start a booking for ${p.title}. A ${p.depositPercent}% deposit is paid online or by card; the balance is paid on arrival.` } as Record<string, string>)}>
      <div className="grid gap-6">
        <fieldset className="rounded-2xl border border-join-line bg-white p-5">
          <legend className="px-2 font-heading text-lg font-bold">1. {join ? 'Choose your departure' : 'Choose your travel date'}</legend>
          {join ? (
            p.departures.length ? (
              <div role="radiogroup" aria-label="Departure dates" className="mt-2 grid gap-2">
                {p.departures.map((d) => (
                  <label key={d.id} className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 text-sm ${departureId === d.id ? 'border-join-orange bg-join-soft' : 'border-join-line'}`}>
                    <span className="flex items-center gap-3">
                      <input type="radio" name="departure" value={d.id} checked={departureId === d.id} onChange={() => setDeparture(d.id)} className="h-4 w-4 accent-[#F58220]" />
                      <span className="font-semibold">{new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', dateStyle: 'long' }).format(new Date(d.date))}</span>
                    </span>
                    <span className="text-join-mute">{d.seats} seats left · {money(d.price, p.currency)} pp</span>
                  </label>
                ))}
              </div>
            ) : <p className="mt-2 text-sm text-join-mute">No open departures right now. Call {p.phone} or email {p.email} and we will find you a seat.</p>
          ) : (
            <label className={`${label} mt-2 max-w-xs`}>Preferred start date
              <input type="date" required min={p.minDate} value={date} onChange={(e) => setDate(e.target.value)} className={input} />
            </label>
          )}
        </fieldset>

        <fieldset className="rounded-2xl border border-join-line bg-white p-5">
          <legend className="px-2 font-heading text-lg font-bold">2. Travellers</legend>
          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            <label className={label}>Adults
              <input type="number" inputMode="numeric" min={1} max={20} required value={adults} onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))} className={input} />
            </label>
            <label className={label}>Children
              <input type="number" inputMode="numeric" min={0} max={20} value={children} onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))} className={input} />
            </label>
          </div>
          {!!p.singleSupplement && (
            <label className="mt-4 flex items-center gap-2 text-sm"><input type="checkbox" checked={singleRoom} onChange={(e) => setSingle(e.target.checked)} className="h-4 w-4 accent-[#F58220]" />Single room (+{money(p.singleSupplement, p.currency)})</label>
          )}
          {!join && p.extras.length > 0 && (
            <div className="mt-4"><p className={label}>Optional extras (quoted separately)</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">{p.extras.map((x) => (
                <label key={x} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={extras.includes(x)} onChange={(e) => setExtras(e.target.checked ? [...extras, x] : extras.filter((y) => y !== x))} className="h-4 w-4 accent-[#F58220]" />{x}</label>
              ))}</div></div>
          )}
        </fieldset>

        <fieldset className="rounded-2xl border border-join-line bg-white p-5">
          <legend className="px-2 font-heading text-lg font-bold">3. Your details</legend>
          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            <label className={label}>Full name<input name="name" required autoComplete="name" className={input} /></label>
            <label className={label}>Email<input name="email" type="email" required autoComplete="email" className={input} /></label>
            <label className={label}>Phone (with country code)<input name="phone" type="tel" required autoComplete="tel" className={input} /></label>
            <label className={label}>Country<input name="country" autoComplete="country-name" className={input} /></label>
          </div>
          <label className={`${label} mt-4`}>Accessibility or dietary needs (optional)<input name="accessibility" className={input} /></label>
          <label className={`${label} mt-4`}>Anything else we should know? (optional)<textarea name="notes" rows={3} className={input} /></label>
          <div aria-hidden="true" className="absolute left-[-9999px]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        </fieldset>

        <fieldset className="rounded-2xl border border-join-line bg-white p-5">
          <legend className="px-2 font-heading text-lg font-bold">4. Pay your {p.depositPercent}% deposit</legend>
          <div role="radiogroup" aria-label="Payment method" className="mt-2 grid gap-2">
            {p.methods.card && <label className={`flex items-center gap-3 rounded-xl border p-3 text-sm ${method === 'card' ? 'border-join-orange bg-join-soft' : 'border-join-line'}`}><input type="radio" name="pm" checked={method === 'card'} onChange={() => setMethod('card')} className="accent-[#F58220]" /><span><b>Card</b> (Visa, Mastercard) on our secure payment page</span></label>}
            {p.methods.mpesa && <label className={`flex items-center gap-3 rounded-xl border p-3 text-sm ${method === 'mpesa' ? 'border-join-orange bg-join-soft' : 'border-join-line'}`}><input type="radio" name="pm" checked={method === 'mpesa'} onChange={() => setMethod('mpesa')} className="accent-[#F58220]" /><span><b>M-Pesa</b>: a prompt is sent to your phone</span></label>}
            {noGateway && <label className="flex items-center gap-3 rounded-xl border border-join-orange bg-join-soft p-3 text-sm"><input type="radio" checked readOnly className="accent-[#F58220]" /><span><b>Send me a payment link</b>: we email it within a few minutes</span></label>}
          </div>
          {method === 'mpesa' && <label className={`${label} mt-4 max-w-xs`}>M-Pesa phone number<input name="mpesaPhone" type="tel" placeholder="0712 345 678" className={input} /></label>}
          <label className="mt-5 flex items-start gap-2 text-sm"><input type="checkbox" name="terms" required className="mt-0.5 h-4 w-4 accent-[#F58220]" /><span>I agree to the <a href="/payment-terms" target="_blank" className="font-semibold text-join-orange-dark underline">payment terms</a>: {p.depositPercent}% now, the balance on arrival.</span></label>
        </fieldset>

        <div role="alert" aria-live="assertive" className="min-h-6 text-sm font-semibold text-red-700">{error}</div>
        <p role="status" className="text-sm font-semibold text-green-800">{message}</p>
      </div>

      <aside aria-labelledby="sum-h" className="self-start rounded-2xl border border-join-line bg-white p-5 shadow-md lg:sticky lg:top-24">
        <h2 id="sum-h" className="font-heading text-lg font-bold">Your booking</h2>
        <p className="mt-1 text-sm text-join-mute">{p.title}</p>
        <dl className="mt-4 grid gap-2 text-sm">
          <div className="flex justify-between"><dt>{adults} adult{adults > 1 ? 's' : ''} × {money(unit, p.currency)}</dt><dd>{money(price.adultsTotal, p.currency)}</dd></div>
          {children > 0 && <div className="flex justify-between"><dt>{children} child{children > 1 ? 'ren' : ''}</dt><dd>{money(price.childrenTotal, p.currency)}</dd></div>}
          {price.supplement > 0 && <div className="flex justify-between"><dt>Single room</dt><dd>{money(price.supplement, p.currency)}</dd></div>}
          <div className="flex justify-between border-t border-join-line pt-2 font-bold"><dt>Total</dt><dd>{money(price.total, p.currency)}</dd></div>
          <div className="flex justify-between rounded-lg bg-join-soft p-2 font-bold text-join-ink"><dt>Pay today ({p.depositPercent}%)</dt><dd>{money(price.deposit, p.currency)}</dd></div>
          <div className="flex justify-between text-join-mute"><dt>Balance on arrival</dt><dd>{money(price.balance, p.currency)}</dd></div>
        </dl>
        <button type="submit" disabled={busy || (join && !departureId)} className="mt-5 w-full rounded-xl bg-join-orange px-5 py-3 font-semibold text-join-ink hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-join-blue disabled:opacity-60">
          {busy ? 'Processing…' : `Pay ${money(price.deposit, p.currency)} deposit`}
        </button>
        <p className="mt-3 text-xs text-join-mute">Need help? <a className="font-semibold underline" href={`tel:${p.phone.replace(/[^\d+]/g, '')}`}>{p.phone}</a></p>
      </aside>
    </form>
  )
}
