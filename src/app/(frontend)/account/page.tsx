import { noindexMetadata } from '@/lib/cms-meta'
import { getPayloadServer } from '@/utilities/payloadServer'
import Link from 'next/link'
import { PageSeo } from '@/components/seo/PageSeo'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'

export const dynamic = 'force-dynamic'

export const generateMetadata = () => noindexMetadata('My account', '/account')

export default async function AccountPage() {

  return (
    <>
      <PageSeo path={'/account'} name={'My Account | JaeTravel Expeditions'} description={'Look up your bookings by booking reference and email address. Manage your safari bookings with JaeTravel Expeditions.'} crumbs={[{ name: 'Home', url: '/' }, { name: 'My Account', url: '/account' }]} />
      <section className="py-20 sm:py-28 lg:py-32">
        <div className="container mx-auto px-6 max-w-2xl">
          <div className="mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-orange text-white text-[10px] font-bold uppercase tracking-[0.2em] mb-6 shadow-lg shadow-brand-orange/30">
              My Account
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-brand-charcoal leading-tight mb-6">
              My Account
            </h1>
            <p className="text-brand-muted text-lg leading-relaxed">
              Look up your bookings by booking reference and email address. Manage your safari bookings with
              JaeTravel Expeditions.
            </p>
          </div>

          <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'My Account', url: '/account' }]} />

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
