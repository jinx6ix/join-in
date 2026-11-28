import Link from 'next/link'
import React from 'react'
import { CalendarDays, Star } from 'lucide-react'

import { CmsImage } from '@/components/cms/CmsImage'
import { KIND_LABEL, type TourCardView } from '@/lib/tour-data'
import { money } from '@/utilities/money'

/**
 * Tour card matching the approved design: photo with an orange pill, bold title,
 * calendar line ("4 Days • From $850") and a rating line. Entire card is one link (title link stretched).
 */
export function TourCard({ tour, priority = false }: { tour: TourCardView; priority?: boolean }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-join-line bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative h-[130px] overflow-hidden">
        <CmsImage
          media={tour.image}
          alt={`${tour.title} — ${KIND_LABEL[tour.kind].toLowerCase()}${tour.destination ? ` in ${tour.destination}` : ''}`}
          sizes="(min-width:1280px) 220px, (min-width:640px) 45vw, 100vw"
          priority={priority}
          width={440}
          height={260}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-lg bg-join-orange px-3 py-1 text-xs font-bold text-join-ink">{KIND_LABEL[tour.kind]}</span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 id={`tour-${tour.slug}`} className="font-heading text-base font-bold leading-snug text-join-ink">
          <Link href={tour.href} className="after:absolute after:inset-0 hover:text-join-orange-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-join-blue">
            {tour.title}
          </Link>
        </h3>
        <p className="flex items-center gap-2 text-sm text-join-mute">
          <CalendarDays aria-hidden="true" className="h-4 w-4 text-join-orange-dark" />
          <span>{tour.days} {tour.days === 1 ? 'Day' : 'Days'}</span>
          <span aria-hidden="true" className="text-join-orange">•</span>
          <span>From {money(tour.price, tour.currency)}</span>
        </p>
        {tour.rating && tour.reviewCount > 0 ? (
          <p className="flex items-center gap-1.5 text-sm font-semibold text-join-ink">
            <Star aria-hidden="true" className="h-4 w-4 fill-[#e89a00] text-[#e89a00]" />
            {tour.rating.toFixed(1)}
            <span className="font-normal text-join-mute">({tour.reviewCount} {tour.reviewCount === 1 ? 'review' : 'reviews'})</span>
          </p>
        ) : null}
      </div>
    </article>
  )
}
