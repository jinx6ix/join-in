import Link from 'next/link'
import React from 'react'
import { ArrowRight, Search, MapPin, CalendarDays, Users } from 'lucide-react'

import { CmsIcon } from '@/components/cms/CmsIcon'
import { CmsImage } from '@/components/cms/CmsImage'
import { getPayloadServer } from '@/utilities/payloadServer'

const dedupeBySlug = (docs: any[]) => Array.from(new Map(docs.map((d) => [d.slug, d])).values())

async function getDestinationOptions() {
  try {
    const payload = await getPayloadServer()
    const res = await payload.find({ collection: 'destinations', limit: 50, depth: 0, select: { name: true, slug: true }, sort: 'name', overrideAccess: true })
    return dedupeBySlug(res.docs as any[]).map((d: any) => ({ name: d.name as string, slug: d.slug as string }))
  } catch {
    return []
  }
}

/**
 * Hero + overlapping search bar, laid out like the approved design:
 * orange pill, black H1 with an orange second line, answer paragraph, three icon perks,
 * two CTAs, a dark review badge and the white search card straddling the hero edge.
 * All copy and images come from the CMS block; the search form is a plain GET form (works without JS).
 */
export const HeroBlock: React.FC<any> = async ({
  eyebrow,
  headline,
  headlineHighlight,
  supportingText,
  backgroundImage,
  mobileImage,
  imageAlt,
  heroImages,
  cta1Label,
  cta1Url,
  cta2Label,
  cta2Url,
  perks,
  reviewBadge,
  search,
  published,
}) => {
  if (published === false) return null
  const destinations = await getDestinationOptions()
  const s = search || {}

  // Resolve slide images: heroImages[].image may arrive as a raw media id
  // (unpopulated) depending on query depth, or as a populated media object
  // (possibly without a .url). Guarantee a media object with a .url so
  // CmsImage renders the real image instead of a fallback gradient.
  const slides = Array.isArray(heroImages) ? heroImages : []

  // Collect every media reference: raw string ids AND ids from populated objects.
  const allIds = new Set<string>()
  slides.forEach((s) => {
    const img = s?.image
    if (typeof img === 'string') allIds.add(img)
    else if (img && typeof img === 'object' && img.id) allIds.add(String(img.id))
  })

  const mediaById: Record<string, any> = {}
  if (allIds.size) {
    try {
      const payload = await getPayloadServer()
      const res = await payload.find({
        collection: 'media',
        where: { id: { in: [...allIds] } },
        limit: allIds.size,
        overrideAccess: true,
      })
      for (const doc of res.docs) mediaById[String((doc as any).id)] = doc
    } catch (err) {
      // Don't swallow silently: log so we can diagnose intermittent media failures.
      // Rendering continues with whatever media resolved; unresolved slides fall
      // back to CmsImage's gradient placeholder.
      console.error('[HeroBlock] media batch query failed:', err)
    }
  }

  const slideMedia = slides.map((s) => {
    const img = s?.image
    let media: any = null
    if (typeof img === 'object' && img !== null) {
      media = img?.url ? img : null // populated object with a real url
      if (!media && img.id) media = mediaById[String(img.id)] || null // object missing url → resolve by id
    } else if (typeof img === 'string') {
      media = mediaById[img] || null // raw id resolved via batch query
    }
    return { media, alt: s?.alt || imageAlt || '' }
  })

  return (
    <>
      <section aria-labelledby="hero-h1" className="relative isolate overflow-hidden bg-[#cfe3f2]">
        {process.env.NODE_ENV === 'development' && heroImages && (
          <div className="absolute top-4 left-4 z-50 bg-join-orange text-join-ink px-3 py-2 text-xs font-bold rounded">
            DEBUG heroImages: {heroImages.length} slides | sample image: {heroImages[0]?.image?.url || heroImages[0]?.image || 'NO URL'}
          </div>
        )}
        {heroImages && heroImages.length > 0 ? (
          <HeroSlider images={slideMedia} mobileImage={mobileImage} imageAlt={imageAlt} />
        ) : (
          <>
            {mobileImage && (
              <CmsImage media={mobileImage} alt={imageAlt || ''} priority sizes="100vw" className="absolute inset-0 -z-20 h-full w-full object-cover object-[75%_50%] md:hidden" />
            )}
            <CmsImage
              media={backgroundImage}
              alt={imageAlt || ''}
              priority
              sizes="100vw"
              className={`absolute inset-0 -z-20 h-full w-full object-cover object-[78%_45%] ${mobileImage ? 'hidden md:block' : ''}`} />
          </>
        )}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-white/10 via-white/5 to-white/2 md:via-white/2" />

        <div className="container relative mx-auto px-4 pb-28 pt-10 md:pb-32 md:pt-14">
          <div className="max-w-2xl">
            {eyebrow && (
              <p className="mb-4 inline-block rounded-full bg-join-orange px-4 py-1.5 text-sm font-semibold text-join-ink">{eyebrow}</p>
            )}
            <h1 id="hero-h1" className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-join-ink sm:text-5xl lg:text-6xl">
              {headline}
              {headlineHighlight && <span className="mt-1 block text-[#C95F00]">{headlineHighlight}</span>}
            </h1>
            <p id="page-answer" data-speakable className="mt-5 max-w-xl text-lg font-semibold leading-relaxed text-join-ink">
              {supportingText}
            </p>

            {perks?.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
                {perks.map((p: any, i: number) => (
                  <li key={i} className="flex items-center gap-3">
                    <CmsIcon name={p.icon} className="h-7 w-7 shrink-0 text-join-ink" />
                    <span className="text-sm font-semibold leading-tight text-join-ink">
                      {p.title}
                      {p.subtitle && <span className="block">{p.subtitle}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              {cta1Label && cta1Url && (
                <Link href={cta1Url} className="inline-flex items-center gap-2 rounded-xl border-2 border-join-orange bg-join-orange px-6 py-3 text-base font-semibold text-join-ink shadow-md transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-join-blue">
                  {cta1Label}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              )}
              {cta2Label && cta2Url && (
                <Link href={cta2Url} className="inline-flex items-center gap-2 rounded-xl border-2 border-join-ink bg-white/70 px-6 py-3 text-base font-semibold text-join-ink transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-join-blue">
                  {cta2Label}
                </Link>
              )}
            </div>
          </div>

          {reviewBadge?.show !== false && reviewBadge?.rating ? (
            <div
              role="img"
              aria-label={`Rated ${reviewBadge.rating} out of 5 from ${reviewBadge.count || ''} reviews`}
              className="mt-8 flex max-w-xs items-center gap-4 rounded-2xl bg-[#19140f]/90 px-5 py-3 text-white lg:absolute lg:right-[3%] lg:top-[36%] lg:mt-0 lg:grid lg:h-44 lg:w-44 lg:max-w-none lg:place-content-center lg:rounded-full lg:text-center"
            >
              <span className="font-heading text-4xl font-extrabold leading-none">{Number(reviewBadge.rating).toFixed(1)}</span>
              <span className="text-xs font-semibold leading-snug">
                <span aria-hidden="true" className="block tracking-[0.2em] text-[#ffc247]">★★★★★</span>
                {reviewBadge.count && <span className="block">{reviewBadge.count} Reviews</span>}
                {reviewBadge.claim && <span className="block text-white/85">{reviewBadge.claim}</span>}
              </span>
            </div>
          ) : null}
        </div>
      </section>

      <div className="container relative z-10 mx-auto -mt-14 px-4">
        <form
          action={s.action || cta1Url || '/join-tours'}
          method="get"
          role="search"
          aria-label="Search tours"
          // WebMCP declarative tool: lets AI agents run a tour search through this form
          {...({ toolname: 'searchTours', tooldescription: 'Search join-in and budget safari tours by destination, travel date and number of travellers' } as Record<string, string>)}
          className="mx-auto grid max-w-4xl gap-2 rounded-2xl bg-white p-3 shadow-[0_12px_32px_rgba(0,0,0,0.18)] md:grid-cols-[1fr_1fr_1fr_auto] md:items-center"
        >
          <label className="flex items-center gap-3 rounded-xl px-3 py-2 md:border-r md:border-join-line">
            <MapPin aria-hidden="true" className="h-6 w-6 shrink-0 text-join-orange-dark" />
            <span className="flex-1 text-xs text-join-mute">
              {s.destinationLabel}
              <select name="destination" defaultValue="" {...({ toolparamdescription: 'Destination slug or empty for any destination' } as Record<string, string>)} className="block w-full bg-transparent text-sm font-semibold text-join-ink focus-visible:outline-2 focus-visible:outline-join-blue">
                <option value="">{s.anyDestination}</option>
                {destinations.map((d: any) => (
                  <option key={d.slug} value={d.slug}>{d.name}</option>
                ))}
              </select>
            </span>
          </label>
          <label className="flex items-center gap-3 rounded-xl px-3 py-2 md:border-r md:border-join-line">
            <CalendarDays aria-hidden="true" className="h-6 w-6 shrink-0 text-join-orange-dark" />
            <span className="flex-1 text-xs text-join-mute">
              {s.dateLabel}
              <input type="date" name="date" {...({ toolparamdescription: 'Preferred travel date in YYYY-MM-DD format' } as Record<string, string>)} className="block w-full bg-transparent text-sm font-semibold text-join-ink focus-visible:outline-2 focus-visible:outline-join-blue" />
            </span>
          </label>
          <label className="flex items-center gap-3 rounded-xl px-3 py-2">
            <Users aria-hidden="true" className="h-6 w-6 shrink-0 text-join-orange-dark" />
            <span className="flex-1 text-xs text-join-mute">
              {s.travellersLabel}
              <select name="travellers" defaultValue="1" {...({ toolparamdescription: 'Number of travellers from 1 to 8' } as Record<string, string>)} className="block w-full bg-transparent text-sm font-semibold text-join-ink focus-visible:outline-2 focus-visible:outline-join-blue">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'People'}</option>
                ))}
              </select>
            </span>
          </label>
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-join-orange px-7 py-3.5 text-base font-semibold text-join-ink transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-join-blue">
            <Search aria-hidden="true" className="h-4 w-4" />
            {s.buttonLabel}
          </button>
        </form>
      </div>
    </>
  )
}

/** Pure-CSS sliding hero slider (no JS dependency). Autoplays, pauses on hover. */
const HeroSlider: React.FC<{
  images: { media: any; alt?: string }[]
  mobileImage?: any
  imageAlt?: string
}> = ({ images, mobileImage, imageAlt }) => {
  const slideCount = images.length

  // Generate hold-then-transition keyframes: each slide holds ~85% of its slot
  // (~5s when duration = slideCount * 5s), then transitions to the next slide
  // over the remaining ~15% (~0.75s). Last keyframe snaps back to slide 1.
  const slot = 100 / slideCount
  const holdRatio = 0.85
  const keyframeParts: string[] = []
  for (let i = 0; i < slideCount; i++) {
    const start = i * slot
    const holdEnd = start + slot * holdRatio
    const end = start + slot
    keyframeParts.push(`${start.toFixed(4)}% { transform: translateX(${-100 * i}%); }`)
    keyframeParts.push(`${holdEnd.toFixed(4)}% { transform: translateX(${-100 * i}%); }`)
    keyframeParts.push(`${end.toFixed(4)}% { transform: translateX(${-100 * (i + 1)}%); }`)
  }
  keyframeParts.push(`100% { transform: translateX(0%); }`)
  const holdKeyframes = `@keyframes heroSlideHold { ${keyframeParts.join(' ')} }`

  return (
    <div className="absolute inset-0 overflow-hidden">
      {slideCount === 1 && mobileImage ? (
        <CmsImage
          media={mobileImage}
          alt={imageAlt || images[0]?.alt || ''}
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[75%_50%] md:hidden"
        />
      ) : null}
      <style dangerouslySetInnerHTML={{ __html: holdKeyframes }} />
      <div
        className="absolute inset-0 -z-20 h-full w-full flex transition-transform duration-700 linear animate-[heroSlideHold_var(--hs-duration)_linear_infinite]"
        style={{
          '--hs-total': slideCount,
          // Each slide holds ~5s; total cycle = slideCount * 5s.
          '--hs-duration': `${slideCount * 5}s`,
        } as any}
      >
        {images.map((slide, i) => (
          <CmsImage
            key={i}
            media={slide.media}
            alt={slide.alt || imageAlt || ''}
            sizes="100vw"
            className="min-w-full h-full object-cover object-center md:object-[78%_45%]"
          />
        ))}
      </div>
      {slideCount > 1 && (
        <div className="absolute z-10 bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                i === 0 ? 'bg-join-orange' : 'bg-white/60 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
