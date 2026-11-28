import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <section className="container mx-auto px-4 py-20 text-center">
      <h1 className="font-heading text-4xl font-extrabold text-join-ink">Page not found</h1>
      <p className="mx-auto mt-3 max-w-xl text-join-mute">That page does not exist or has moved. Try one of these instead.</p>
      <p className="mt-6 flex flex-wrap justify-center gap-4 font-semibold">
        <Link className="text-join-orange-dark underline" href="/">Home</Link>
        <Link className="text-join-orange-dark underline" href="/join-tours">Join tours</Link>
        <Link className="text-join-orange-dark underline" href="/budget-tours">Budget tours</Link>
        <Link className="text-join-orange-dark underline" href="/destinations">Destinations</Link>
      </p>
    </section>
  )
}
