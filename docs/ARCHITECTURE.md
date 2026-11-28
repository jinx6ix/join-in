# JoinInSafaris.com — Architecture (Phase 2)

**Source repository:** `C:\Users\Jinx\Documents\Jae.co.ke\join-in/join-in`  
**Database provider:** MongoDB (`@payloadcms/db-mongodb` 3.94.1) — preserved, no migration.  
**Canonical domain:** `https://joininsafaris.com` (`NEXT_PUBLIC_SITE_URL`)  
**Brand:** JaeTravel Expeditions  
**SAGE baseline:** 72/100 (jaetravel.co.ke/flamingo-safari-tours) → target 90+ every category, 95+ overall.

---

## 1. Design principles (non-negotiable)

- **Additive only**: existing `Users`, `Pages`, `Posts`, `Media`, `Categories`, `Header`, `Footer` collections/globals are untouched.
- **No production data loss**, no table/collection resets, no auth removal, no `.env` commits.
- **Server-side validation** for every booking/payment/inventory operation. Frontend numbers are never trusted.
- **Real CMS data**: no hardcoded tour content, prices, or review counts in React components.
- **One canonical domain**: `https://joininsafaris.com` everywhere (sitemap, canonical, OG, structured data).
- **Reviews only from verified CMS `Reviews` collection** — no fabricated ratings.

---

## 2. Payload collections (new, additive)

All new collections live in `src/collections/`, registered in `src/payload.config.ts`.

### 2.1 Users (extend existing)
File: `src/collections/Users/index.ts` — add fields (keep auth):
- `role` (select): Super Admin | Administrator | Tour Manager | Booking Manager | Finance Manager | Content Editor | Customer
- `status` (select): active | suspended
- `phone` (text)
- `lastLogin` (date)
Access control: role-based at collection + field level. Finance Manager cannot edit bookings; Content Editor cannot approve payments.

### 2.2 JoinInTours
File: `src/collections/JoinInTours/index.ts`
- title (text, required), slug, shortDescription (textarea), fullDescription (rich text)
- featuredImage (relationship → media), gallery (array → media)
- destinations (relationship → Destinations, many)
- durationDays (number), durationNights (number)
- startingLocation (text), endingLocation (text)
- transport (text), accommodation (text)
- groupMin (number), groupMax (number)
- startingPrice (number), currency (select: USD/EUR/KES default KES), singleSupplement (number)
- includedServices (array text), excludedServices (array text)
- itinerary (array: dayNumber, title, description, activities, meals, accommodation, transport)
- faqs (array: question, answer)
- featured (checkbox), published (checkbox)
- seo (group: seoTitle, metaDescription, canonical, keywords, ogImage → media)
- timestamps, versions drafts

### 2.3 BudgetTours (independent collection)
File: `src/collections/BudgetTours/index.ts`
- IDENTITY: title, slug, shortDescription, fullDescription, featuredImage, gallery, destinations, tourCategory (Join-in | Budget), tourStatus (draft | published | archived), featured
- TRAVEL: durationDays, durationNights, startingPoint, endingPoint, transportType, accommodationType, minTravellers, maxTravellers, suitableTravellerTypes (array text)
- PRICING: startingPrice, currency, pricePerPerson, childPricing (number), singleSupplement, groupPricing (array), seasonalPricing (array), promotionalPricing (number), depositConfiguration (number/%), remainingBalance (number), paymentDeadline (date)
- ITINERARY: array (dayNumber, title, description, activities, meals, accommodation, transport)
- INCLUSIONS: includedItems (array), excludedItems (array), parkFees (number), accommodation (text), meals (text), transport (text), guideServices (text), optionalExtras (array)
- DEPARTURES: relationship → Departures (many), departureAvailability (computed), bookingDeadline (date), capacity (number), departureStatus
- SEO group, FAQs, Related pages
- timestamps, versions drafts

### 2.4 Destinations
File: `src/collections/Destinations/index.ts`
- name, slug, country, region, description, featuredImage → media, gallery, attractions (array text), bestTravelPeriod (text), relatedTours (relationship → JoinInTours + BudgetTours), faqs (array), seo group
- timestamps, versions drafts

### 2.5 Departures (shared)
File: `src/collections/Departures/index.ts`
- tourType (select: join-in | budget, required)
- joinInTour (relationship → JoinInTours, required if tourType=join-in)
- budgetTour (relationship → BudgetTours, required if tourType=budget)
- departureDate (date, required), returnDate (date), bookingDeadline (date)
- capacity (number, required), heldSeats (number, default 0), confirmedSeats (number, default 0)
- minGroupSize (number), maxGroupSize (number)
- departureStatus (select: draft | open | filling-fast | confirmed | sold-out | cancelled)
- priceOverride (number, optional)
- confirmationRequirements (text)
- Custom validation: exactly one of joinInTour/budgetTour set based on tourType; capacity > 0; returnDate >= departureDate
- indexes on tourType + tour relationship + departureDate for availability queries

Available seats = capacity − confirmedSeats − heldSeats (held seats with expiry > now).

### 2.6 Bookings
File: `src/collections/Bookings/index.ts`
- bookingReference (text, unique, generated: JS-<8 random uppercase>)
- bookingType (select: join-in | budget)
- tour (polymorphic relationship → JoinInTours | BudgetTours)
- departure (relationship → Departures)
- customer (relationship → Customers)
- travellerCount (number), travellerInformation (array: firstName, lastName, email, nationality, dietaryNeeds, accessibilityRequirements)
- accommodationSelection (text), optionalExtras (array: name, price)
- totalPrice (number), depositDue (number), amountPaid (number, default 0), outstandingBalance (computed)
- currency (text)
- paymentStatus (select: unpaid | partial | paid | refunded)
- bookingStatus (select: Draft | Pending | Held | Awaiting Payment | Partially Paid | Confirmed | Cancelled | Expired | Refunded)
- reservationExpiry (date), bookingDate (date, auto), specialRequests (text)
- Hooks: pre-save validate outstandingBalance = totalPrice − amountPaid; state transitions enforced server-side only.

### 2.7 Customers
File: `src/collections/Customers/index.ts`
- firstName, lastName, email (unique), phone, country, nationality
- bookingHistory (relationship → Bookings, many, read-only UI), communicationPreferences (object: email, whatsapp, sms)
- Access: customers read own record; admins read all; sensitive fields (nationality, phone) restricted to admin roles.

### 2.8 Payments
File: `src/collections/Payments/index.ts`
- booking (relationship → Bookings, required)
- provider (select: mpesa | card | bank-transfer)
- providerTransactionId (text), amount (number), currency (text)
- paymentMethod (text), status (select: pending | completed | failed | refunded)
- providerReference (text), paymentDate (date, auto), verifiedTimestamp (date)
- NEVER store full card numbers or CVV. Audit log on every status change.
- Idempotency key stored to prevent duplicate callback processing.

### 2.9 Reviews
File: `src/collections/Reviews/index.ts`
- customerName (text), reviewText (text, required), rating (number 1-5, required)
- tour (relationship → JoinInTours | BudgetTours, optional)
- source (select: cms | google | safaribookings | tripadvisor), sourceUrl (text)
- verified (checkbox), published (checkbox)
- Only published + verified reviews count toward public ratings.

### 2.10 FAQs
File: `src/collections/FAQs/index.ts`
- question (text, required), answer (rich text, required), category (select)
- relatedTour (relationship → JoinInTours | BudgetTours), relatedDestination (relationship → Destinations)
- published (checkbox), sortOrder (number)

### 2.11 Posts (Travel Guides — reuse existing)
Existing `Posts` collection reused for travel guides; add `tourType`/`destination` relationships where useful. No new collection needed unless user wants separation.

---

## 3. Payload globals (new/extended)

All in `src/globals/`, registered in `src/payload.config.ts`.

| Global | Slug | Key fields |
|---|---|---|
| SiteSettings | site-settings | siteName, primaryDomain, defaultCurrency, supportEmail, supportPhone, physicalAddress (Nairobi, Kenya), timezone |
| Homepage | homepage | hero (title, subheadline, label, features array, ctas array, backgroundImage → media), searchWidgetConfig, section toggles, reviewBadge (rating, count, claim — only if verified) |
| Navigation | navigation | primary nav array (link: label, url, external), mobileDrawerConfig |
| Footer | footer | extend existing: logo → media, description, contactTel, contactEmail, address, nav columns, social links, legal links (privacy/terms/cancellation/accessibility), copyright |
| ContactSettings | contact-settings | email, phone, address, whatsapp, businessHours |
| SocialSettings | social-settings | facebook, instagram, twitter, tiktok, youtube, linkedin |
| ReviewSettings | review-settings | displayThreshold, sources, aggregationMethod |
| BookingSettings | booking-settings | holdDurationMinutes (default 15), depositPercentage, paymentDeadlineHours, cancellationPolicyText |
| PaymentSettings | payment-settings | mpesaEnvironment (sandbox|production), mpesaShortcode, mpesaPasskey, cardGateway (stripe|paypal|none), bankTransferInstructions (rich text), bankAccountName, bankAccountNumber, bankName, bankBranch, bankSwift |
| SEOSettings | seo-settings | defaultTitleTemplate, defaultDescription, defaultOgImage → media, defaultTwitterCard, hreflangConfig, robotsDefaults |

Access: all globals read: public; write: authenticated admin roles only.

---

## 4. Public route architecture (Next.js App Router)

All under `src/app/(frontend)/`. Server Components by default; client components only for interactive widgets (search form, booking steps, payment UI).

```
(frontend)/
  page.tsx                          /  — Homepage (hero + search widget + popular tours + trust panel + sections)
  join-tours/page.tsx               /join-tours — Join-in listing + search + filters
  budget-tours/page.tsx             /budget-tours — Budget listing + search + filters
  join-tours/[slug]/page.tsx        /join-tours/[slug] — Join-in detail + departures + booking CTA
  budget-tours/[slug]/page.tsx      /budget-tours/[slug] — Budget detail + departures + booking CTA
  destinations/page.tsx             /destinations — Destination list
  destinations/[slug]/page.tsx      /destinations/[slug] — Destination detail + related tours
  departures/page.tsx               /departures — All departures calendar/list
  about/page.tsx                    /about
  contact/page.tsx                  /contact
  faqs/page.tsx                     /faqs
  travel-guides/page.tsx            /travel-guides — Guide list
  travel-guides/[slug]/page.tsx     /travel-guides/[slug] — Guide detail
  reviews/page.tsx                  /reviews
  accessibility/page.tsx            /accessibility
  privacy-policy/page.tsx           /privacy-policy
  terms-and-conditions/page.tsx     /terms-and-conditions
  cancellation-policy/page.tsx      /cancellation-policy
  payment-policy/page.tsx           /payment-policy
  booking/join-tour/[slug]/page.tsx /booking/join-tour/[slug] — Join-in booking wizard
  booking/budget-tour/[slug]/page.tsx /booking/budget-tour/[slug] — Budget booking wizard
  booking/confirmation/[reference]/page.tsx /booking/confirmation/[reference]
  account/layout.tsx + page.tsx     /account
  account/bookings/page.tsx         /account/bookings
  account/bookings/[reference]/page.tsx /account/bookings/[reference]
  account/profile/page.tsx          /account/profile
  sitemaps/*.ts                     XML sitemaps (tours, destinations, departures, pages, posts)
  api/                              Webhooks: /api/webhooks/mpesa, /api/webhooks/card, /api/bookings/hold, /api/bookings/release
```

**No duplicate routes**, no duplicate headers (single `Layout` shell renders Header + Footer once).

---

## 5. Booking engine architecture (MongoDB-safe)

### 5.1 State machine (server-enforced)
```
Draft → Pending → Held → Awaiting Payment → Partially Paid → Confirmed
          ↘              ↘                    ↘
          Cancelled    Expired               Refunded
```
- Transitions enforced in Payload `Bookings` `validate` hook + server actions. Browser cannot set `bookingStatus` or `paymentStatus`.
- `Held` → `Expired` when `reservationExpiry < now` (cleanup job / TTL).
- `Held` → `Confirmed` only after `Payments.status === completed`.

### 5.2 Seat inventory (MongoDB equivalent of row locking)
- Seat hold: `Departures` update with transaction + atomic `$inc` on `heldSeats`, guarded by `capacity − confirmedSeats − heldSeats >= requested`.
- Confirmation: atomic `$inc` on `confirmedSeats`, `$inc` (decrement) on `heldSeats`, within same transaction.
- Release (expiry/cancellation): `$inc` heldSeats negative, delete hold.
- Concurrency: MongoDB multi-document session transactions (`session.withTransaction`) for hold/create/release. No in-memory timers; scheduled job (Payload Jobs queue + cron) scans `reservationExpiry < now` and releases.
- All availability reads computed server-side: `available = capacity − confirmedSeats − heldSeats(active, unexpired)`.

### 5.3 Reservation hold flow
1. POST `/api/bookings/hold` — validate departure, seats, price → create `Bookings` (status=Held, reservationExpiry=now+holdDuration) → atomic increment heldSeats → return reference.
2. Booking form client polls/server-renders confirmation within hold window.
3. On payment success → status=Confirmed, heldSeats→confirmedSeats.
4. On expiry/cancel → release heldSeats.

### 5.4 Price calculation (server-only)
`src/lib/booking/pricing.ts` — `calculatePrice({ tour, departure, travellerCount, extras, accommodation })`:
- base = departure.priceOverride ?? tour.startingPrice
- per-person × adults + child pricing + single supplement + extras − discounts
- deposit = total × bookingSettings.depositPercentage
- outstanding = total − amountPaid
Never accept client-supplied totals.

---

## 6. Payment architecture (extensible)

`src/lib/payments/` with provider adapter pattern:
- `mpesa.ts` — Safaricom Daraja: STK Push, validation (phone format +254), callback, verification, duplicate protection via idempotency key, server-side status update.
- `card.ts` — hosted checkout/tokenized (Stripe or PayPal placeholder; config-driven), no card storage, server-side verification.
- `bank-transfer.ts` — display instructions, manual reconciliation by Finance Manager, no auto-confirm on screenshot.
- `src/app/api/webhooks/mpesa/route.ts`, `/api/webhooks/card/route.ts` — callback auth, idempotency, idempotent status transitions.
- Secrets only in server env (`MPESA_*`, `CARD_*`, `CRON_SECRET`). `.env.example` lists all with placeholder values; real `.env` never committed.

---

## 7. SEO / AEO / GEO architecture (SAGE-driven)

`src/lib/seo/`:
- `generateMetadata.ts` — centralized metadata factory from Payload SEO fields + SEOSettings global; canonical always `https://joininsafaris.com`.
- `structured-data.ts` — JSON-LD generators: Organization, TravelAgency, WebSite, WebPage, BreadcrumbList, TouristTrip, Offer, ItemList, ImageObject, FAQPage, SpeakableSpecification (voice).
- `breadcrumbs.ts` — breadcrumb component + structured data.
- `llms.txt` — `/llms.txt` route + `/sitemap.xml` (all public pages/tours/destinations/departures).
- `robots.ts` — dynamic `robots.txt`, indexable default.
- Hreflang: self-referencing + x-default only if translations added (not created unless real translations exist).
- SAGE gap fixes from baseline: `WebPage.name`, `Product.image`, `Organization.url`, `ItemList.itemListOrder`, `VideoObject.embedUrl`, image dimensions + lazy loading, `<time>` elements, `<dl>` definitions, heading IDs, 40-60 word answer paragraphs, definition lists, comparison tables, modern image formats ≥80%.

Content strategy (AEO):
- Answer-targeted pages: "What is a join-in safari?", "How much does a Kenya budget safari cost?", etc. — 40-60 word lead answers under question headings, definition lists, ordered how-to lists, comparison tables.
- One H1 per page, logical H2/H3, semantic HTML (header/nav/main/article/section/footer), `datetime` on `<time>`.

---

## 8. File organization (additive to existing)

```
src/
  app/(frontend)/          → routes above
  app/(payload)/           → existing, untouched
  collections/
    Users/index.ts         → extend (role, status, phone, lastLogin)
    JoinInTours/index.ts   → new
    BudgetTours/index.ts   → new
    Destinations/index.ts  → new
    Departures/index.ts    → new
    Bookings/index.ts      → new
    Customers/index.ts     → new
    Payments/index.ts      → new
    Reviews/index.ts       → new
    FAQs/index.ts          → new
  globals/                 → site-settings, homepage, navigation, footer(extend), contact-settings, social-settings, review-settings, booking-settings, payment-settings, seo-settings
  lib/
    seo/                   → generateMetadata, structured-data, breadcrumbs, llms
    booking/               → pricing, inventory, state-machine, hold, release
    payments/              → mpesa, card, bank-transfer, webhooks
    notifications/         → email, whatsapp templates
    validation/            → zod schemas
    pricing.ts, inventory.ts
  components/
    layout/                → Layout shell (Header once, Footer once)
    navigation/            → header, mobile drawer
    hero/                  → hero section
    tours/                 → tour cards, listings
    departures/            → departure list
    booking/               → wizard steps, forms
    destinations/          → destination cards
    reviews/               → review badge, list
    seo/                   → JSON-LD, breadcrumbs
    ui/                    → shadcn/ui base (existing)
  hooks/                   → useBooking, useSearch, useAvailability
  providers/               → theme, etc. (existing)
  types/                   → shared TS types
  utilities/               → existing getURL, getMediaUrl, etc.
```

---

## 9. Testing & verification commands (baseline to run)

- `pnpm build` — production build (must pass)
- `pnpm lint` — ESLint
- `npx tsc -p tsconfig.json --noEmit` — typecheck (compare against pre-existing error baseline)
- `pnpm test:int` — vitest unit/integration
- `pnpm test:e2e` — Playwright E2E (15 tests in Part 19.4)
- `pnpm payload generate:types` — regenerate `src/payload-types.ts` after collection changes

---

## 10. Open decisions / approvals needed

1. **Real review data:** The design's "5.0 / 723+ Reviews" badge is not verified. I will wire the badge to the CMS `Reviews` collection (published + verified only). Publish only when real reviews exist — confirm you want the badge hidden until then.
2. **Payment credentials:** M-Pesa Daraja (shortcode/passkey), card gateway keys, bank details — not configured. I will build adapters + `.env.example` entries; mark as "requires real credentials for production."
3. **Travel Guides:** Reuse existing `Posts` collection (recommended) vs create dedicated `TravelGuides` collection. I'll reuse `Posts`.
4. **Departures index route:** `/departures` lists all departures across both tour types — confirm.
5. **Hold duration:** default 15 minutes (configurable via `BookingSettings` global).

Proceeding to Phase 3 (Design System) + collection implementation next unless you want changes above.
