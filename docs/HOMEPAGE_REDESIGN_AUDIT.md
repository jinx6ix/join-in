# Homepage Redesign Audit

## Project Overview

**Project:** JoinInSafaris.com  
**Stack:** Next.js 16.4.6, React 19.2.9, Payload CMS 3.94.1, MongoDB, Tailwind CSS v4, TypeScript  
**Canonical Domain:** https://joininsafaris.com  
**Audit Date:** November 25, 2026

## Existing Architecture

### Collections (Payload CMS)
| Collection | Slug | Key Fields |
|------------|------|------------|
| Users | users | Authentication, roles |
| Pages | pages | CMS-managed pages with layout blocks |
| Posts | posts | Blog posts with SEO metadata |
| Media | media | Image/file uploads with focal point |
| Categories | categories | Tour/post categories |
| JoinInTours | join-in-tours | Tour title, slug, description, pricing, itinerary, departures |
| BudgetTours | budget-tours | Tour title, slug, description, pricing, itinerary, departures |
| Destinations | destinations | Name, slug, country, region, description, image, attractions |
| Departures | departures | Tour type, tour relationship, dates, capacity, seats, status |
| Bookings | bookings | Booking reference, tour, travellers, pricing, payment status |
| Customers | customers | Customer profiles |
| Payments | payments | Payment transactions, webhooks |
| Reviews | reviews | Customer name, rating, review text, source, verified |
| FAQs | faqs | Question, answer, category, related tour/destination, published |

### Globals (Payload CMS)
| Global | Slug | Key Fields |
|--------|------|------------|
| Header | header | navItems (link array, max 6) |
| Footer | footer | logo, description, contactTel, contactEmail, address, navItems |
| SiteSettings | site-settings | siteName, primaryDomain, defaultCurrency, supportEmail, supportPhone, physicalAddress |
| Homepage | homepage | hero (label, headline, subHeadline, supportingText, backgroundImage, cta1/2, features array), reviewBadge, searchPlaceholder |
| ContactSettings | contact-settings | email, phone, whatsapp, address, businessHours |
| SocialSettings | social-settings | facebook, instagram, twitter, tiktok, youtube, linkedin |
| ReviewSettings | review-settings | displayThreshold, sources, aggregationMethod |
| BookingSettings | booking-settings | holdDurationMinutes, depositPercentage, paymentDeadlineHours, cancellationPolicyText |
| PaymentSettings | payment-settings | mpesaEnvironment, mpesaShortcode, mpesaPasskey, cardGateway, bank details |
| SEOSettings | seo-settings | defaultTitleTemplate, defaultDescription, defaultOgImage, defaultTwitterCard, robotsDefaults |

### Existing Blocks
| Block | Slug | Purpose |
|-------|------|---------|
| ArchiveBlock | archive | Archive listing |
| BannerBlock | banner | Styled notification banner |
| CallToActionBlock | cta | Rich text + link group CTA |
| CodeBlock | code | Code display with copy button |
| ContentBlock | content | Multi-column rich text |
| FormBlock | formBlock | Form builder |
| MediaBlock | mediaBlock | Media display |
| RelatedPostsBlock | relatedPosts | Related post links |

### Existing Frontend Routes
| Route | Component | Status |
|-------|-----------|--------|
| / | page.tsx | Exists, has hardcoded editorial content |
| /[slug] | page.tsx | CMS-driven pages with RenderBlocks |
| /join-tours | page.tsx | TourListing with join-in filter |
| /budget-tours | page.tsx | TourListing with budget filter |
| /join-tours/[slug] | page.tsx | TourDetail component |
| /budget-tours/[slug] | page.tsx | TourDetail component |
| /destinations | page.tsx | Destination listing |
| /destinations/[slug] | page.tsx | Destination detail |
| /departures | page.tsx | Departure listing table |
| /posts | page.tsx | Blog listing |
| /posts/[slug] | page.tsx | Blog post detail |
| /search | page.tsx | Search results |
| /account | page.tsx | Account lookup form |
| /account/bookings | page.tsx | Booking lookup |
| /account/bookings/[reference] | page.tsx | Booking voucher |
| /booking/join-tour/[slug] | page.tsx | Booking wizard |
| /booking/budget-tour/[slug] | page.tsx | Booking wizard |
| /booking/confirmation/[reference] | page.tsx | Booking confirmation |
| /robots.txt | route.ts | Generated |
| /sitemaps/*.xml | route.ts | Generated |
| /llms.txt | route.ts | Generated |
| /api/bookings/* | route.ts | Booking API (hold, confirm, release) |
| /api/webhooks/* | route.ts | Payment webhooks (MPesa, Card) |

## Existing SEO Implementation

### Schema Utilities (`src/lib/seo/schema-enhanced.ts`)
- organizationSchema() - Organization with sameAs social profiles
- webSiteSchema() - WebSite with SearchAction potentialAction
- webPageSchema() - WebPage with publisher/author
- breadcrumbSchema() - BreadcrumbList
- touristTripSchema() - TouristTrip for tour pages
- offerSchema() - Offer with price/currency/availability
- faqPageSchema() - FAQPage with Question/Answer
- speakableSchema() - SpeakableSpecification for voice
- articleSchema() - Article for blog posts
- buildAllSchema() - Combines all schemas

### Metadata Utilities (`src/lib/seo/metadata.ts`)
- buildMetadata() - Centralized Next.js Metadata factory
- canonicalUrl() - Forces https://joininsafaris.com
- buildSeoSettings() - Reads from SEOSettings global

### SEO Components (`src/components/seo/`)
| Component | Purpose |
|-----------|---------|
| StructuredData | Client-side JSON-LD injection via useEffect |
| SkipLink | Skip-to-content accessibility link |
| Breadcrumbs | Hierarchical breadcrumb nav with JSON-LD |
| AnswerSection | Question-based FAQ with schema |
| ComparisonTable | Semantic HTML comparison tables |
| DefinitionList | DL/DT/DD definition lists |
| SEOContentSection | Keyword-rich content blocks |
| VoiceReadySection | Short paragraphs with speakable schema |
| WebMCP | Tool registration for agent interactivity |
| WebMCPAttributes | Declarative tool attributes on forms |

## Identified Gaps & Required Changes

### 1. Hardcoded Editorial Content (CRITICAL - Must Fix)

**Homepage (`src/app/(frontend)/page.tsx`):**
- `FEATURES` array - 3 hardcoded benefit items
- `FAQ_DATA` array - 4 hardcoded FAQs
- `JOIN_IN_PRICING_ROWS` / `BUDGET_PRICING_ROWS` - 8 hardcoded pricing rows
- `SECTION_IDS` - Hardcoded section IDs
- Trust panel - 3 hardcoded features
- Search widget options - Hardcoded destinations/travellers

**Header (`src/Header/Component.client.tsx`):**
- `NAV_ITEMS` - 6 hardcoded nav items
- `DESTINATION_DROPDOWN_ITEMS` - 6 hardcoded destinations
- "Plan Your Trip" CTA - Hardcoded

**Footer (`src/Footer/Component.tsx`):**
- `COMPANY` object - Hardcoded name, description, phone, email, address
- `FOOTER_LINKS` - 4 hardcoded link sections
- `SOCIAL_LINKS` - 4 hardcoded social links
- Copyright year - Dynamic but company name hardcoded

### 2. Missing Homepage Sections (per Master Prompt)

| Section | Status |
|---------|--------|
| Top Contact Bar | MISSING |
| Main Navigation | EXISTS (but hardcoded) |
| Hero | EXISTS (partially CMS-driven) |
| Floating Tour Search | EXISTS (but hardcoded options) |
| Benefits Bar | MISSING |
| Popular Tours | EXISTS (partially CMS-driven) |
| Why Travel With Us | EXISTS (partially hardcoded) |
| How Join-in Safaris Work | MISSING |
| Why Choose Budget Safari | MISSING |
| Join-in vs Private Comparison | EXISTS (hardcoded data) |
| Safari Destinations | MISSING |
| Upcoming Departures | MISSING |
| FAQ Section | EXISTS (hardcoded data) |
| Voice & Conversational Answers | EXISTS (partially hardcoded) |
| Related Travel Guides | MISSING |
| Final CTA | EXISTS (hardcoded) |
| Newsletter | MISSING |
| Footer | EXISTS (but hardcoded) |

### 3. Missing Payload CMS Blocks

| Block | Status |
|-------|--------|
| HeroBlock | MISSING |
| SearchBlock | MISSING |
| BenefitsBlock | MISSING |
| FeaturedToursBlock | MISSING |
| TrustFeaturesBlock | MISSING |
| HowItWorksBlock | MISSING |
| ComparisonTableBlock | MISSING |
| DestinationsBlock | MISSING |
| UpcomingDeparturesBlock | MISSING |
| FAQBlock | MISSING |
| ShortAnswersBlock | MISSING |
| RelatedPostsBlock | EXISTS |
| CTASectionBlock | EXISTS (CallToAction) |
| NewsletterBlock | MISSING |
| CustomLinkBlock | MISSING |

### 4. Missing Design System Components

| Component | Status |
|-----------|--------|
| Container | MISSING |
| Section | MISSING |
| SectionHeading | MISSING |
| Stack | MISSING |
| Inline | MISSING |
| Grid | MISSING |
| Card | MISSING |
| Surface | MISSING |
| Divider | MISSING |
| Button | EXISTS (ShadCN) |
| IconButton | MISSING |
| Badge | MISSING |
| Eyebrow | MISSING |
| TextLink | MISSING |
| Breadcrumbs | EXISTS |
| ResponsiveImage | MISSING |
| Skeleton | MISSING |
| EmptyState | MISSING |
| ErrorState | MISSING |
| VisuallyHidden | MISSING |
| FocusRing | MISSING |
| Tooltip | MISSING |

### 5. Missing Icon Registry

Lucide React is installed but no centralized icon registry exists.

## Implementation Plan

### Phase A: Repository Audit (COMPLETE - this document)

### Phase B: Design System & Icon Registry
- Create `src/components/design-system/` with all layout primitives
- Create `src/components/icons/` with Lucide icon registry

### Phase C: Payload CMS Blocks
- Create `src/blocks/Homepage/` with all required blocks
- Extend Homepage global with block-based layout array

### Phase D: Homepage Implementation
- Rewrite `src/app/(frontend)/page.tsx` to render CMS blocks
- Implement all 18 sections from top contact bar to footer

### Phase E: Header & Footer CMS Migration
- Migrate hardcoded nav items to Header global
- Migrate hardcoded footer links to Footer global + Destinations collection

### Phase F: SEO/AEO/GEO
- Ensure all pages have Organization, WebSite, WebPage, BreadcrumbList JSON-LD
- Add TouristTrip + Offer schemas to tour detail pages
- Add FAQPage + Speakable schemas to FAQ sections
- Verify sitemap, robots.txt, llms.txt

### Phase G: Accessibility & Responsive
- WCAG 2.2 AA compliance
- Skip-to-content, focus indicators, ARIA labels
- Responsive breakpoints: 320px, 375px, 390px, 430px, 768px, 1024px, 1280px, 1440px, 1920px

### Phase H: Testing
- Unit tests for components
- Integration tests for CMS data flow
- Playwright E2E tests

### Phase I: Documentation
- docs/HOMEPAGE_REDESIGN_AUDIT.md
- docs/DESIGN_SYSTEM.md
- docs/PAYLOAD_HOMEPAGE_CMS.md
- docs/SEO_AEO_GEO_IMPLEMENTATION.md
- docs/ACCESSIBILITY_REPORT.md
- docs/PERFORMANCE_REPORT.md
- docs/TEST_REPORT.md

## Constraints

- NO hardcoded editorial content in React components
- All content must come from Payload CMS
- Preserve existing booking engine, payment integrations, authentication
- Do not remove existing working functionality
- TypeScript must pass with 0 errors
- ESLint must pass with 0 errors
- Production build must pass
- MongoDB Atlas transactions are unreliable on this network - avoid multi-doc transactions

## Brand Tokens (Already Defined)
| Token | Value | Purpose |
|-------|-------|---------|
| Brand orange | #F5820B | Main CTA and highlights |
| Deep green | #17321D | Trust sections and footer |
| Charcoal | #171717 | Main headings |
| Warm background | #FAF7F0 | Page background |
| Cream | #FFF8ED | Soft sections |
| White | #FFFFFF | Cards and navigation |
| Border | #E9E4DB | Card and input borders |
| Muted | #666666 | Supporting text |

## Typography (Already Configured)
- Headings: Manrope (bold/semibold)
- Body: Inter (regular)
- Labels: Inter (medium)
- Buttons: Inter (semibold)
