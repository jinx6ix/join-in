import { noindexMetadata } from '@/lib/cms-meta'
import { getPayloadServer } from '@/utilities/payloadServer'
import Link from 'next/link'
import { PageSeo } from '@/components/seo/PageSeo'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'

export const dynamic = 'force-dynamic'

export const generateMetadata = () => noindexMetadata('My bookings', '/account/bookings')

export default async function AccountBookingsPage({
  searchParams,
}: {
  searchParams: { reference?: string; email?: string }
}) {
  const payload = await getPayloadServer()
  const { reference, email } = searchParams


  let booking: any = null
  let error: string | null = null

  if (reference && email) {
    try {
      const res = await payload.find({
        collection: 'bookings',
        where: {
          bookingReference: { equals: reference },
        },
        limit: 1,
        pagination: false,
        depth: 2,
        overrideAccess: true,
      })
      const b = res.docs[0]
      if (!b) {
        error = 'No booking found with that reference.'
      } else if (
        !Array.isArray(b.travellerInformation) ||
        !b.travellerInformation.some(
          (t: any) => t.email?.toLowerCase() === email.toLowerCase(),
        )
      ) {
        error = 'The email address does not match this booking.'
      } else {
        booking = b
      }
    } catch {
      error = 'Unable to look up booking. Please try again.'
    }
  }

  return (
    <>
      <PageSeo path={'/account/bookings'} name={'My Bookings | JaeTravel Expeditions'} description={'Look up your safari bookings by booking reference and email address. Manage your bookings with JaeTravel Expeditions.'} crumbs={[{ name: 'Home', url: '/' }, { name: 'My Account', url: '/account' }, { name: 'My Bookings', url: '/account/bookings' }]} />
      <section className="py-20 sm:py-28 lg:py-32">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-orange text-white text-[10px] font-bold uppercase tracking-[0.2em] mb-4 shadow-lg shadow-brand-orange/30">
                My Bookings
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-brand-charcoal leading-tight">
                My Bookings
              </h1>
            </div>
            <Link
              href="/account"
              className="text-brand-orange font-semibold text-sm hover:underline"
            >
              ← Back
            </Link>
          </div>

          <Breadcrumbs items={[
            { name: 'Home', url: '/' },
            { name: 'My Account', url: '/account' },
            { name: 'My Bookings', url: '/account/bookings' },
          ]} />

          {error && (
            <div className="rounded-xl border border-brand-orange/30 bg-brand-orange/10 p-4 mb-6 text-brand-orange">
              {error}
            </div>
          )}

          {booking ? (
            <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8 shadow-sm mb-8">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs text-brand-muted uppercase tracking-wider">
                    Booking Reference
                  </dt>
                  <dd className="font-mono font-bold text-brand-charcoal">
                    {booking.bookingReference}
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs text-brand-muted uppercase tracking-wider">
                    Status
                  </dt>
                  <dd
                    className={cn(
                      'inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold',
                      booking.bookingStatus === 'Confirmed'
                        ? 'bg-brand-green/10 text-brand-green'
                        : 'bg-brand-orange/10 text-brand-orange',
                    )}
                  >
                    {booking.bookingStatus || 'Pending'}
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs text-brand-muted uppercase tracking-wider">
                    Tour
                  </dt>
                  <dd className="text-brand-charcoal">
                    {(booking.tour as { title?: string })?.title || 'Safari Tour'}
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs text-brand-muted uppercase tracking-wider">
                    Travellers
                  </dt>
                  <dd className="text-brand-charcoal">{booking.travellerCount || 0}</dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs text-brand-muted uppercase tracking-wider">
                    Amount Paid
                  </dt>
                  <dd className="text-brand-charcoal">
                    ${booking.amountPaid || 0} {booking.currency || 'USD'}
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs text-brand-muted uppercase tracking-wider">
                    Outstanding
                  </dt>
                  <dd className="text-brand-charcoal">
                    {(booking.totalPrice || 0) - (booking.amountPaid || 0)} {booking.currency || 'USD'}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <Link
                  href={`/account/bookings/${booking.bookingReference}`}
                  className="bg-brand-orange text-white px-6 py-3 rounded-lg font-semibold text-center block hover:bg-brand-orange-dark transition-colors"
                >
                  View Voucher & Details
                </Link>
              </div>
            </div>
          ) : (!error && (reference || email) && (
            <div className="rounded-xl border border-brand-border/30 bg-brand-cream/40 p-4 mb-6 text-brand-muted">
              No booking found matching those details.
            </div>
          ))}

          <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8 shadow-sm">
            <form
              action="/account/bookings"
              method="get"
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-semibold text-brand-charcoal mb-1">
                  Booking reference
                </label>
                <input
                  name="reference"
                  placeholder="e.g. JS-A1B2C3D4"
                  className="w-full px-4 py-3 rounded-lg border border-brand-border bg-white text-brand-charcoal focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-charcoal mb-1">
                  Email address
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-lg border border-brand-border bg-white text-brand-charcoal focus:ring-2 focus:ring-brand-orange focus:border-brand-orange outline-none"
                  required
                />
              </div>
              <button
                className="bg-brand-orange text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-orange-dark transition-colors w-full"
              >
                Find my booking
              </button>
            </form>
          </div>

          <p className="mt-8 text-center text-brand-muted text-sm">
            Don&rsquo;t have your reference? Check your confirmation email or contact us at
            info@joininsafaris.com.
          </p>
        </div>
      </section>
    </>
  )
}

function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}
