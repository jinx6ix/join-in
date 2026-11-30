import { noindexMetadata } from '@/lib/cms-meta'
import { getPayloadServer } from '@/utilities/payloadServer'
import Link from 'next/link'
import { StructuredData } from '@/components/seo/StructuredData'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { webPageSchema, breadcrumbSchema } from '@/lib/seo/schema-enhanced'

export const dynamic = 'force-dynamic'

export const generateMetadata = () => noindexMetadata('Booking confirmation', '/booking/confirmation')

export default async function ConfirmationPage({
  params,
}: {
  params: Promise<{ reference: string }>
}) {
  const { reference } = await params
  const payload = await getPayloadServer()

  let booking: any = null
  try {
    const res = await payload.find({
      collection: 'bookings',
      where: { bookingReference: { equals: reference } },
      limit: 1,
      pagination: false,
      depth: 2,
      overrideAccess: true,
    })
    booking = res.docs[0] ?? null
  } catch {
    booking = null
  }

  if (!booking) {
    return (
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-3xl font-bold text-brand-charcoal mb-4">
            Booking Not Found
          </h1>
          <p className="text-brand-muted">
            No booking found for reference <span className="font-mono">{reference}</span>.
          </p>
          <Link
            href="/"
            className="inline-block mt-6 text-brand-orange font-semibold hover:underline"
          >
            Return to homepage
          </Link>
        </div>
      </section>
    )
  }

  const isConfirmed = booking.bookingStatus === 'Confirmed'

  return (
    <section className="py-16 sm:py-24 border-y border-brand-border bg-brand-warm-bg">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className={`flex items-center justify-center mb-6 ${isConfirmed ? 'text-brand-green' : 'text-brand-orange'}`}>
            <span className="text-4xl">{isConfirmed ? '✓' : '!'}</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-brand-charcoal mb-2">
            {isConfirmed ? 'Booking Confirmed' : 'Booking Received'}
          </h1>
          <p className="text-brand-muted mb-8">
            Your booking reference is{' '}
            <span className="font-mono font-bold text-brand-charcoal">{reference}</span>. Save this
            reference for all future correspondence.
          </p>

          <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8 shadow-sm mb-8">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-xs text-brand-muted uppercase tracking-wider">
                  Booking Reference
                </dt>
                <dd className="font-mono font-bold text-brand-charcoal">{reference}</dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-xs text-brand-muted uppercase tracking-wider">
                  Status
                </dt>
                <dd
                  className={cn(
                    'inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold',
                    isConfirmed ? 'bg-brand-green/10 text-brand-green' : 'bg-brand-orange/10 text-brand-orange',
                  )}
                >
                  {isConfirmed ? 'Confirmed' : booking.bookingStatus || 'Pending'}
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
                <dd className="text-brand-charcoal">
                  {booking.travellerCount || 0}
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-xs text-brand-muted uppercase tracking-wider">
                  Total Paid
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
          </div>

          {isConfirmed ? (
            <div className="space-y-3">
              <p className="text-brand-green/90 font-semibold">
                Your safari booking is confirmed. A confirmation email with your voucher and itinerary
                has been sent to {booking.customerEmail || booking.customer?.email}.
              </p>
              <Link
                href="/account/bookings"
                className="inline-block bg-brand-orange text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-orange-dark transition-colors"
              >
                View My Bookings
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-brand-muted">
                Your booking enquiry has been received. We will review availability and confirm your
                departure date shortly. You will pay the deposit and balance on arrival once confirmed.
              </p>
              <Link
                href="/"
                className="inline-block bg-brand-orange text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-orange-dark transition-colors"
              >
                Return to homepage
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}
