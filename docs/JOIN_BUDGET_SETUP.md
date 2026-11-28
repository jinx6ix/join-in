# Join-in & Budget Safaris: setup guide

## 1. Run the content seed (instead of SQL)
This project runs on MongoDB through Payload CMS, so there are no SQL tables to insert into.
The seed uses the Payload Local API, which works with any database adapter and runs all validation and hooks.

```bash
pnpm install
pnpm seed:content        # safe to re-run: updates by slug
```
It creates: contact and deposit settings (30%), destinations, FAQs, 2 join-in tours, 2 budget tours,
departures for the join-in tours, 11 CMS pages (including `payment-terms`), the homepage layout (about 2,300 words), header and footer.
Edit the copy in `scripts/seed-content/*.ts` or later in `/admin`.

## 2. Add images (WebP or AVIF only)
Uploads in `/admin > Media` accept only `.webp` and `.avif`. Every image needs alt text.
Attach: Homepage > Hero block > Hero photo; each tour's featured image and gallery; each destination's featured image.
Cards and the hero render a neutral placeholder until images are attached.

## 3. Payments
- Card: set `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET`; add the webhook `/api/webhooks/card`.
- M-Pesa: set the `MPESA_*` variables (and `MPESA_FX_RATE` when prices are in USD).
- A 30% deposit (Booking Settings) is charged online; the balance is paid on arrival.
- Booking emails go to the Contact Settings email and to the customer (SMTP variables).

## 4. Search engines
`/sitemap.xml` (index), `/sitemaps/{pages,tours,destinations,posts}.xml` (with image entries), `/robots.txt`, `/llms.txt`.
Set `INDEXNOW_KEY` to ping IndexNow when tours or pages are published.
Submit `https://joininsafaris.com/sitemap.xml` in Google Search Console.

## 5. Things to review before launch
Tour inclusions, itineraries, group sizes and departure dates in the seed are drafts: confirm them.
Privacy policy and terms pages are short drafts: have them reviewed. Replace the payment-terms page text with your terms document.
Reviews are not seeded. Add real reviews in `/admin > Reviews` (verified + published) to enable star ratings and review rich results.
