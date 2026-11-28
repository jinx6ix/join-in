import { noindexMetadata } from '@/lib/cms-meta'
import { getPayloadServer } from '@/utilities/payloadServer'
import Link from 'next/link'
import { PageSeo } from '@/components/seo/PageSeo'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'

export const dynamic = 'force-dynamic'

export const generateMetadata = () => noindexMetadata('Booking details', '/account/bookings')

export default async function AccountBookingDetailPage({
  params,
}: {
  params: Promise<{ reference: string }>
}) {
  const { reference } = await params
  const payload = await getPayloadServer()


  let booking: any = null
  let error: string | null = null

  try {
    const res = await payload.find({
      collection: 'bookings',
      where: { bookingReference: { equals: reference } },
      limit: 1,
      pagination: false,
      depth: 3,
      overrideAccess: true,
    })
    booking = res.docs[0] ?? null
    if (!booking) error = 'Booking not found.'
  } catch {
    error = 'Unable to load booking.'
  }

  if (error || !booking) {
    return (
      <>
        <PageSeo path={`/account/bookings/${reference}`} name={`Booking Voucher ${reference} | JaeTravel Expeditions`} description={`View your safari booking voucher ${reference}. Travel details, pricing, and payment status for your JaeTravel Expeditions safari.`} crumbs={[{ name: 'Home', url: '/' }, { name: 'My Account', url: '/account' }, { name: 'My Bookings', url: '/account/bookings' }]} />
        <section className="py-20 text-center">
          <div className="container mx-auto px-4">
            <h1 className="font-heading text-3xl font-bold text-brand-charcoal mb-4">
              Booking Not Found
            </h1>
            <p className="text-brand-muted">
              No booking found for reference <span className="font-mono">{reference}</span>.
            </p>
            <Link
              href="/account/bookings"
              className="inline-block mt-6 text-brand-orange font-semibold hover:underline"
            >
              Search again
            </Link>
          </div>
        </section>
      </>
    )
  }

  const isConfirmed = booking.bookingStatus === 'Confirmed'
  const outstanding = (booking.totalPrice || 0) - (booking.amountPaid || 0)

  return (
    <>
      <PageSeo path={`/account/bookings/${reference}`} name={`Booking Voucher ${reference} | JaeTravel Expeditions`} description={`View your safari booking voucher ${reference}. Travel details, pricing, and payment status for your JaeTravel Expeditions safari.`} crumbs={[{ name: 'Home', url: '/' }, { name: 'My Account', url: '/account' }, { name: 'My Bookings', url: '/account/bookings' }]} />
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <Link
            href="/account/bookings"
            className="inline-block mb-6 text-brand-orange font-semibold text-sm hover:underline"
          >
            ← Back to my bookings
          </Link>

          <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8 shadow-sm mb-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="font-heading text-2xl font-bold text-brand-charcoal">
                  Safari Voucher
                </h2>
                <p className="text-brand-muted">
                  Reference: <span className="font-mono font-bold">{reference}</span>
                </p>
              </div>
              <div className={cn(
                'px-4 py-2 rounded font-bold',
                isConfirmed ? 'bg-brand-green/10 text-brand-green' : 'bg-brand-orange/10 text-brand-orange',
              )}>
                {isConfirmed ? 'CONFIRMED' : booking.bookingStatus || 'PENDING'}
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <dt className="text-xs text-brand-muted uppercase tracking-wider">
                  Tour
                </dt>
                <dd className="font-bold text-brand-charcoal">
                  {(booking.tour as { title?: string })?.title || 'Safari Tour'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-brand-muted uppercase tracking-wider">
                  Travellers
                </dt>
                <dd className="text-brand-charcoal">{booking.travellerCount || 0}</dd>
              </div>
              <div>
                <dt className="text-xs text-brand-muted uppercase tracking-wider">
                  Total Price
                </dt>
                <dd className="text-brand-charcoal">
                  ${booking.totalPrice || 0} {booking.currency || 'USD'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-brand-muted uppercase tracking-wider">
                  Amount Paid
                </dt>
                <dd className="text-brand-charcoal">
                  ${booking.amountPaid || 0} {booking.currency || 'USD'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-brand-muted uppercase tracking-wider">
                  Outstanding
                </dt>
                <dd className={outstanding > 0 ? 'text-brand-orange font-bold' : 'text-brand-charcoal'}>
                  ${outstanding} {booking.currency || 'USD'}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-brand-muted uppercase tracking-wider">
                  Special Requests
                </dt>
                <dd className="text-brand-muted">
                  {booking.specialRequests || 'None'}
                </dd>
              </div>
            </dl>

            {booking.travellerInformation && Array.isArray(booking.travellerInformation) && booking.travellerInformation.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-brand-charcoal mb-3">Travellers</h3>
                <ul className="space-y-2 text-sm text-brand-muted">
                  {booking.travellerInformation.map((t: any, i: number) => (
                    <li key={i} className="flex gap-3">
                      <span className="w-6 text-center font-bold text-brand-orange">
                        #{i + 1}
                      </span>
                      <span>
                        {t.firstName} {t.lastName}{t.nationality ? ` (${t.nationality})` : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => window.print()}
              className="flex-1 border border-brand-border rounded-lg px-6 py-3 text-brand-charcoal font-semibold flex items-center justify-center gap-2 hover:bg-brand-cream transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2h-2m-4 4h.01" />
              </svg>
              Download Voucher (Print)
            </button>
            {outstanding > 0 && (
              <Link
                href="/"
                className="flex-1 bg-brand-orange text-white px-6 py-3 rounded-lg font-semibold text-center hover:bg-brand-orange-dark transition-colors"
              >
                Pay Outstanding Balance
              </Link>
            )}
          </div>
        </div>
    </section>
    </>
  )
}

function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}
