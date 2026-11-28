# JoinInSafaris.com — Project Audit (Phase 1: Discovery)

**Source repository:** `C:\Users\Jinx\Documents\Jae.co.ke\join-in\join-in`  
**Branch:** master (clean, single commit `ab3b728 feat: initial commit`)  
**Referenced design:** `C:\Users\Jinx\Downloads\JaeTravel Join & Budget Tours Redesign.png`  
**Referenced SAGE baseline:** `C:\Users\Jinx\Downloads\sage-full-jaetravel.co.ke-2026-11-23T07-25-56.md` (jaetravel.co.ke/flamingo-safari-tours, 72/100, Grade B)  
**Target brand:** JaeTravel Expeditions, primary domain `https://joininsafaris.com`

---

## 1. Existing architecture

The repository is the official **Payload Website Template** (Payload 3.x `website` template), repurposed as the starting point for joininsafaris.com. It is a **content publishing / blog starter**, not a booking platform.

- **Framework:** Next.js 16.4.6, App Router, Turbopack, React 19.2.9, React DOM 19.2.9
- **CMS:** Payload CMS 3.94.1 (`@payloadcms/next`, `@payloadcms/ui`, `@payloadcms/richtext-lexical`, `@payloadcms/plugin-seo`, `@payloadcms/plugin-search`, `@payloadcms/plugin-redirects`, `@payloadcms/plugin-form-builder`, `@payloadcms/plugin-nested-docs`, `@payloadcms/admin-bar`, `@payloadcms/live-preview-react`)
- **Database adapter:** `@payloadcms/db-mongodb` 3.94.1 → **MongoDB** (NOT PostgreSQL)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss` 4.1.18), shadcn/ui components, `class-variance-authority`, `clsx`, `tailwind-merge`
- **Icons:** lucide-react 0.563.0
- **Forms:** react-hook-form 7.71.1
- **Image processing:** sharp 0.35.4
- **Language:** TypeScript 5.7.3
- **Package manager:** pnpm (workspace root `pnpm-workspace.yaml`)
- **Testing:** vitest 4.0.18 + @testing-library/react 16.3.0 + jsdom (unit/integration); Playwright 1.63.0 (E2E)
- **Sitemap:** next-sitemap 4.2.3 (postbuild step)
- **Deployment config:** `Dockerfile`, `docker-compose.yml` (Node 22.23.5 + `mongo:latest`), `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.js`, `vitest.config.mts`, `playwright.config.ts`

**Environment variables (`.env`, values present but masked in audit):**
`DATABASE_URL=mongodb://127.0.0.1/...`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL=http://localhost:3000`, `CRON_SECRET`, `PREVIEW_SECRET`

**No `.env` secrets are committed or exposed in this audit.**

---

## 2. Existing technologies & versions (installed, from package.json)

| Package | Version | Role |
|---|---|---|
| next | 16.4.6 | App Router framework |
| react / react-dom | 19.2.9 | UI |
| payload | 3.94.1 | CMS |
| @payloadcms/db-mongodb | 3.94.1 | Database adapter (MongoDB) |
| @payloadcms/ui / admin / next / richtext-lexical | 3.94.1 | Admin UI, editing |
| @payloadcms/plugin-seo / search / redirects / form-builder / nested-docs | 3.94.1 | SEO, search, redirects, forms, nested docs |
| @payloadcms/admin-bar / live-preview-react | 3.94.1 | Admin bar, live preview |
| typescript | 5.7.3 | Type checking |
| tailwindcss / @tailwindcss/postcss | 4.1.18 | Styling |
| @types/react | 19.2.14 | React types |
| @types/node | 22.19.9 | Node types |
| vitest | 4.0.18 | Unit/integration tests |
| @playwright/test | 1.63.0 | E2E tests |
| eslint | 9.16.0 + eslint-config-next 16.4.6 | Linting |
| prettier | 3.4.2 | Formatting |
| sharp | 0.35.4 | Image optimization |
| react-hook-form | 7.71.1 | Forms |
| lucide-react | 0.563.0 | Icons |
| geist | 1.3.0 | Font (next/font) |

**Node engine requirement:** `^22.23.5 || ^24.22.3 || >=26.13.1`; **pnpm:** `^9 || ^10 || ^11`.

---

## 3. Existing collections

| Collection | Slug | Auth | Versions/Drafts | Notes |
|---|---|---|---|---|
| Users | `users` | Yes | No | Auth-enabled; fields: name (+ email/password via auth), timestamps. Access: admin/create/read/update/delete all `authenticated`. |
| Pages | `pages` | gated | Yes (drafts, schedulePublish, max 50) | Layout builder (Hero, Content, MediaBlock, CallToAction, Archive, Form), SEO tab via `@payloadcms/plugin-seo/fields`, `publishedAt`, slug, revalidation hooks. |
| Posts | `posts` | gated | Yes | Blog posts, layout builder, author population hook, revalidation. |
| Media | `media` | gated | No | Uploads, focal point, image sizes. |
| Categories | `categories` | gated | No | Nested taxonomy (nested-docs plugin). |

**Missing (must be created):** JoinInTours, BudgetTours, Destinations, Departures, Bookings, Customers, Payments, Reviews, FAQs, Travel Guides (can reuse Posts or dedicated collection).

---

## 4. Existing globals

| Global | Slug | Fields | Notes |
|---|---|---|---|
| Header | `header` | `navItems` array (max 6) of `link` fields | Read access public; revalidated on change. |
| Footer | `footer` | `navItems` array (max 6) of `link` fields | Read access public; revalidated on change. |

**Missing (must be created):** SiteSettings, Homepage, Navigation, ContactSettings, SocialSettings, ReviewSettings, BookingSettings, PaymentSettings, SEOSettings.

---

## 5. Existing relationships

- Posts → author (Users relationship via `populateAuthors` hook)
- Pages/Posts → layout blocks (embedded, not relational)
- Pages/Posts → media (via blocks and SEO image fields)
- Categories → self-referential nesting (nested-docs)
- Globals → link fields (internal/external URLs)

**No tour, departure, booking, customer, payment, or review collections exist.** No relationships between tours and departures or bookings exist.

---

## 6. Existing database tables (MongoDB collections)

MongoDB is schema-less at the driver level; Payload creates collections as MongoDB collections: `users`, `pages`, `posts`, `media`, `categories`, plus Payload system collections (`payload_preferences`, `payload_logs`, `payload_migrations`, version collections `pages-versions`, `posts-versions`, etc., and the redirects plugin collection).

**No SQL/PostgreSQL schema exists.** The master prompt's Parts 6/13 assume PostgreSQL transactions/row locking for inventory. Because the existing provider is MongoDB and the rule is to preserve the existing database provider unless an approved migration is required, inventory will be implemented with **MongoDB multi-document transactions + atomic `findOneAndUpdate`/`findAndModify` operations** instead of PostgreSQL `SELECT ... FOR UPDATE`. This is a deliberate deviation flagged for user approval (see Open Items).

---

## 7. Existing routes (frontend)

All under `src/app/(frontend)/`:

| Route | File | Purpose |
|---|---|---|
| `/` | `page.tsx` | Homepage (delegates to `[slug]/page`) |
| `/[slug]` | `[slug]/page.tsx` + `page.client.tsx` | Pages/Posts catch-all with `generateMetadata` |
| `/posts` | `posts/page.tsx` + `.client.tsx` | Post list (paginated) |
| `/posts/[slug]` | `posts/[slug]/page.tsx` + `.client.tsx` | Post detail |
| `/posts/page/[pageNumber]` | `posts/page/[pageNumber]/page.tsx` + `.client.tsx` | Paginated list |
| `/search` | `search/page.tsx` + `.client.tsx` | Payload Search plugin results |
| `/sitemaps/pages-sitemap.xml` | `route.ts` | XML sitemap (pages) |
| `/sitemaps/posts-sitemap.xml` | `route.ts` | XML sitemap (posts) |
| `/next/preview`, `/next/exit-preview`, `/next/seed` | `route.ts` | Preview / seed endpoints |
| `not-found.tsx` | — | 404 |

**Payload admin/API routes** under `src/app/(payload)/`: admin UI, GraphQL, REST API (`/api/[...slug]`), import map.

**Missing routes (must be created):** `/join-tours`, `/budget-tours`, `/destinations`, `/departures`, `/about`, `/contact`, `/faqs`, `/travel-guides`, `/reviews`, `/accessibility`, tour detail `.[slug]`, booking flows `/booking/join-tour/[slug]`, `/booking/budget-tour/[slug]`, `/booking/confirmation/[reference]`, `/account/*`, legal pages.

---

## 8. Existing features

- Authentication (Users collection, JWT, Payload auth)
- Access control helpers: `anyone`, `authenticated`, `authenticatedOrPublished`
- Layout builder blocks (Hero, Content, Media, CallToAction, Archive, Form)
- Draft/publish workflow with versions and scheduled publish
- On-demand revalidation hooks on Pages, Posts, Header, Footer
- Live preview
- SEO via Payload SEO plugin (meta title/description/image, Open Graph, Twitter)
- Full-text search (Payload Search plugin) at `/search`
- Redirects (Payload Redirects plugin)
- Sitemap generation (next-sitemap, pages + posts)
- Media library with focal point and image sizes
- UI kit: button, card, checkbox, input, label, pagination, select, textarea (shadcn/ui)
- Existing frontend components: Header, Footer, Pagination, Card, Link, RichText, Media, Search, PageRange, CollectionArchive, AdminBar, BeforeDashboard, BeforeLogin, LivePreviewListener, Logo
- Theme provider (dark mode), heros (High/Medium/Low/Post impact)

**Booking, tour, departure, inventory, payment, and customer-account features do not exist.**

---

## 9. Existing integrations

| Integration | Status |
|---|---|
| Database | MongoDB (local `127.0.0.1` via `.env`) |
| Storage | Payload local filesystem (Media collection) |
| Email | None configured |
| Payments | None configured |
| Search | Payload Search plugin (content search, not tour inventory) |
| SEO | @payloadcms/plugin-seo |
| Analytics | None |
| Real-time | None |
| SMS/WhatsApp | None |
| M-Pesa / Daraja | None |

---

## 10. Existing reusable components (frontend)

`src/components/ui/*`: button, card, checkbox, input, label, pagination, select, textarea.  
`src/components/*`: Header, Footer, Card, Link, Pagination, RichText, Media (Image/Video), Search, PageRange, CollectionArchive, AdminBar, Logo, PayloadRedirects, LivePreviewListener.  
`src/heros/*`: HighImpact, LowImpact, MediumImpact, PostHero, RenderHero.  
`src/blocks/*`: ArchiveBlock, Banner, CallToAction, Code, Content, Form (with sub-fields), MediaBlock, RelatedPosts, RenderBlocks.

None of these are tour/booking-specific. The shadcn/ui kit and Tailwind config are reusable for the new design system.

---

## 11. Existing broken functionality / gaps

- **No booking engine**: no tours, departures, inventory, seat holds, reservation states, or booking flows.
- **No payments**: no M-Pesa, card, or bank-transfer integration; no `Payments` collection.
- **No customer accounts**: `/account/*` routes do not exist; `Customers` collection missing.
- **No real-time availability**: no inventory system or real-time transport.
- **No SEO content model for tours/destinations**: current SEO is generic page/post level only.
- **No structured-data (JSON-LD) generators** for TouristTrip/Offer/Organization beyond what the SEO plugin produces generically.
- **No llms.txt, no breadcrumbs component, no hreflang implementation.**
- **No WebMCP agent tools.**
- **No accessibility audit/remediation** beyond baseline semantic markup.
- **No tour/destination/media assets** for the safari brand; existing media is generic template stock.
- **Canonical domain currently `NEXT_PUBLIC_SERVER_URL=http://localhost:3000`** — must become `https://joininsafaris.com`.
- **No `.env.example` entries for payment/email/SMS credentials** (must be added).

None of the above is "broken" in the template sense — the template works as a blog — but all are **missing features** relative to the acceptance criteria.

---

## 12. Existing security concerns

- `Users` collection access is role-blind (`authenticated` for all operations) — no role-based authorization (Super Admin, Tour Manager, Finance Manager, etc.) exists.
- No CSRF protection beyond Next.js/Payload defaults.
- No rate limiting on auth or booking endpoints.
- `.env` contains real secrets (must not be committed — `.gitignore` should be verified to cover `.env`).
- No audit log for financial/payment mutations.
- Payment logic does not exist, so no server-side payment verification.

---

## 13. Existing SEO implementation

- `@payloadcms/plugin-seo` fields on Pages (meta title, description, image, Open Graph, Twitter, robots, canonical via plugin).
- `generateMeta` utility, `mergeOpenGraph` utility.
- Sitemap via next-sitemap (pages + posts only).
- `robots` metadata indexable.
- No hreflang, no breadcrumbs, no JSON-LD TouristTrip/Offer/Organization, no llms.txt, no image dimension/lazy-loading enforcement at the tour level.
- SAGE baseline (jaetravel.co.ke/flamingo-safari-tours): **72/100** (report labels overall 72/100 Grade B; master prompt cites 73/100 — treat 72/100 as the measured baseline). Key failed/low checks: Structured Data 66 (missing `WebPage.name`, `Product.image`, `Organization.url`), Semantic HTML 85 (low text-to-HTML 4%, missing `<time>`, no `<dl>` definitions), Accessibility 83 (16/24 images missing alt), Internal Linking 75 (no breadcrumbs), Citability 57 (no definition lists, missing table headers, no heading IDs), Performance 60 (images without dimensions/lazy, render-blocking scripts, only 8% modern image formats), Answer Targeting 44, Voice 35, WebMCP 18, URL/Technical 71.

---

## 14. Existing deployment setup

- `Dockerfile`: builds Next.js app, runs `pnpm start`.
- `docker-compose.yml`: Node 22.23.5 app service + `mongo:latest` service; mounts local code; uses `yarn` in the compose command (inconsistent with pnpm lockfile — needs alignment).
- Deployable to Vercel or self-hosted (VPS/Coolify/DigitalOcean).
- No CI/CD config, no backup/restore procedure, no monitoring, no preview environment config.

---

## 15. Missing features (relative to acceptance criteria)

1. Join-in Tours / Budget Tours collections + admin UI
2. Destinations collection + destination pages
3. Departures collection + seat inventory
4. Bookings, Customers, Payments, Reviews, FAQs collections
5. Booking engine: holds, inventory, state machine, price calculation
6. Two booking flows (join-in + budget) + confirmation pages
7. Payment integrations (M-Pesa/Daraja, cards, bank transfer)
8. Notification system (email + WhatsApp)
9. Real-time availability updates
10. Search + filtering with shareable URLs
11. Full public route set (Part 4)
12. Full global settings set (Part 5.2)
13. Design system + brand (JaeTravel Expeditions) + faithful homepage
14. SEO/AEO/GEO structured data, hreflang, llms.txt, breadcrumbs, WebMCP
15. Accessibility (WCAG 2.2 AA), performance budgets, tests (unit/integration/E2E)
16. Deployment, backups, env documentation

---

## 16. Recommended migration approach

**Do not migrate off MongoDB.** The existing provider is MongoDB (`@payloadcms/db-mongodb`), and the standing rule is to preserve the existing database provider unless an approved migration is required. Migrating to PostgreSQL would require rewriting the inventory layer (row locking), re-provisioning infrastructure, and risks existing data — not justified for this scope.

**Deviation to flag for approval:** Master prompt Part 6 specifies PostgreSQL transactions + `SELECT ... FOR UPDATE` row locking. On MongoDB, the equivalent safe approach is:
- Multi-document transactions (`session.withTransaction`) for hold creation and seat deduction
- Atomic `findOneAndUpdate` with `$inc`/comparison for available-seat decrements
- TTL indexes or a scheduled cleanup job for expired reservation holds

All bookings/payments logic will be validated server-side regardless of adapter.

**Implementation approach (additive, non-destructive):**
1. Keep existing `Users`, `Pages`, `Posts`, `Media`, `Categories`, `Header`, `Footer` collections/globals untouched.
2. Add new collections and globals additively to `payload.config.ts`.
3. Add new frontend routes under `src/app/(frontend)/` without altering existing blog routes.
4. Preserve the `/flamingo-safari-tours` slug concern: the SAGE baseline is on `jaetravel.co.ke` (a different domain). Before any redirect/migration of that slug, confirm content ownership and whether `joininsafaris.com` should own it; do not redirect cross-domain without a deliberate policy.
5. Add `.env.example` entries for all new secrets (payment, email, SMS, CRON, site URL); never commit `.env`.

---

## 17. Build/test status (baseline, to be verified)

Commands available:
- `pnpm dev` — dev server
- `pnpm build` — production build (runs `generate:importmap` first via `next` build script; note: build script does NOT call `generate:importmap` automatically — it's a separate script `pnpm generate:importmap`)
- `pnpm start` — production server
- `pnpm lint` — ESLint
- `pnpm test:int` — vitest
- `pnpm test:e2e` — Playwright
- `pnpm payload generate:types` — regenerate `src/payload-types.ts`
- `pnpm generate:importmap` — Payload admin import map

**Not yet run in this session:** `pnpm build`, `pnpm lint`, `pnpm test`, `npx tsc --noEmit`. These must be run as a baseline before changes and after each phase.

---

## 18. Open items / decisions required

1. **Database adapter:** Confirm preserve MongoDB (recommended) vs approve migration to PostgreSQL. Inventory locking approach differs accordingly.
2. **Canonical domain:** `https://joininsafaris.com` (per brief). Existing env references `jaetravel.co.ke`/localhost — update to joininsafaris.com.
3. **Branding:** JaeTravel Expeditions on joininsafaris.com; do not reuse jaetravel.co.ke brand claims without verification.
4. **Review claims:** "5.0 / 723+ Reviews / Trusted by Travellers Worldwide" appears in the design but is **not verified** against any source — do not publish until verified (per brief + SAGE rule: do not fabricate reviews).
5. **Payment credentials:** M-Pesa Daraja, card gateway, bank-transfer details are not configured — build integration interfaces + server logic, add to `.env.example`, mark as requiring real credentials before production.
6. **Scope/phasing:** This is a multi-phase build. Confirm which phase to begin (recommended: Phase 2 Architecture → Phase 3 Design System → Phase 4 Homepage).

---

**Audit status:** Phase 1 complete. No files modified yet. `docs/PROJECT_AUDIT.md` created at `C:\Users\Jinx\Documents\Jae.co.ke\join-in\join-in\docs\PROJECT_AUDIT.md`.
