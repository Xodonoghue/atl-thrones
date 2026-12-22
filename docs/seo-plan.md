# Atlanta organic search plan

Audit date: December 22, 2026. Target: qualified Atlanta rental inquiries and paid bookings, with homepage visibility for “throne chair rentals atlanta” and “atlanta throne chair rentals.” Rankings are an outcome to measure, not a promised deliverable.

## Baseline findings

- The public homepage is crawlable and has a relevant title, but its H1 was “Make Any Celebration Extra Special.” Pricing, rental duration and detailed answers were absent from the marketing page.
- Direct HTTP checks confirmed `/robots.txt` and `/sitemap.xml` returned 404. Missing robots.txt alone does not block indexing; the sitemap adds explicit discovery of canonical pages.
- No canonical links, social image metadata or JSON-LD were defined in the source. Booking/confirmation pages inherited generic indexable metadata.
- The About link went to `/info`, an older rental-request form. The new rental-details page now serves informational links without removing the legacy form.
- Search sampling surfaced competing product/category pages with local service information and prices. This is not a Google rank report or a search-volume estimate. Search Console access is needed to establish impressions, clicks, CTR, position and indexing status.
- GA4 is already present in the root layout. Existing booking URLs contain customer query parameters; do not introduce new URL-based conversion tracking before reviewing parameter collection. This work does not change analytics or payments.

## Implemented in this checkout

- Homepage targets the two primary phrase variants through a clear title, H1 and natural body copy, rather than creating duplicate pages for each word order.
- Visible price and duration use the same constants as booking: $175/chair, six hours, one or two chairs. Added occasion guidance and FAQs.
- Added `/rental-details` for pricing, delivery coverage and booking information, linked from homepage and availability page.
- Added Organization, WebSite and Service JSON-LD with an offer based on the actual booking price. No invented address, phone, hours, ratings or stock claims. This is entity description, not a promise of rich-result eligibility. Google LocalBusiness rich results require additional verified business details.
- Added sitemap, robots.txt, page-specific canonical links and metadata; kept transaction and legacy-form pages out of the sitemap and marked them noindex. Robots does not block those pages so crawlers can see noindex. Noindex is not access control.
- Added social previews and responsive Next Image rendering, including hero prioritization and reserved image dimensions. Performance improvement is expected but must be measured on production.
- Removed the unsupported “#1” headline claim. Existing testimonials remain unchanged and must be verified by the owner before using them elsewhere.

## Release and account work

| Priority / timing | Action | Completion evidence |
| --- | --- | --- |
| P0 — release | Review and deploy this checkout through the existing Railway release workflow. No Railway CLI/configuration or authenticated deployment tool was available in this session. | Production serves the new H1, rental-details page, sitemap and robots with HTTP 200. |
| P0 — after release | Verify a Search Console domain property; submit `https://atlthronechairs.com/sitemap.xml`; inspect `/` and `/rental-details` and request indexing once. | Sitemap accepted; inspected canonical matches HTTPS non-www URL; no accidental indexing blocks. |
| P0 — business facts | Confirm Forsyth coverage: homepage currently lists it but the booking form does not. New text uses the seven counties in the form. Confirm existing testimonials and published contact email. | One owner-approved service-area list across site and listings. |
| P1 — week 1 | Claim/verify Google Business Profile if absent, or update the existing one. Use actual business name, closest available rental category, real contact information, hours, booking URL and truthful service area. Use service-area-business settings if customers cannot visit the address. | Verified profile and consistent public business details; no duplicate listings. |
| P1 — week 1 | Capture previous 28 and 90 days of Search Console data, plus organic leads/bookings in GA4 after checking collection and attribution. | Saved baseline with the dimensions below. |
| P1 — weeks 2–4 | Add original chair close-ups and real event photos with permission. Ask all recent customers for honest reviews without incentives or filtering; respond to reviews. | Authentic photos/reviews on the verified profile. No messages were sent by this task. |
| P2 — weeks 2–6 | Seek relevant links from actual venue, planner and photographer partners; correct established directory listings. | Genuine editorial/referral links and consistent business information. Avoid paid ranking links and bulk directory submissions. |
| P2 — weeks 4–8 | Use query data to decide whether wedding or baby-shower demand warrants a separate page, with original event photos and useful planning details. | Distinct intent and enough unique material to justify a new page. Avoid mass-produced city pages. |

Suggested Business Profile description (review factual accuracy before publishing):

> ATL Thrones provides white-and-gold throne chair rentals for weddings, baby showers, birthdays and quinceañeras in metro Atlanta. Reserve one or two chairs online for a six-hour rental, with delivery, setup and pickup included within our service area. Check your event date on our website or contact us with venue questions.

## Measurement and iteration

Record weekly, compare rolling 28-day periods, and account for holiday/event seasonality. First review at two weeks for crawl errors, then four and eight weeks for search performance. No recurring automation was created.

| Metric | Breakdown | Decision |
| --- | --- | --- |
| Search impressions/clicks/CTR/average position | Search Console: target query variants, broader throne-chair queries, page, mobile vs desktop, US | More impressions with low CTR: review title/snippet against actual results. Impressions without relevant clicks: improve intent match. |
| Indexed URLs and chosen canonical | Homepage and rental-details URL Inspection | Fix exclusion/canonical issues before adding more content. |
| Organic inquiries and paid bookings | GA4/source attribution and verified booking records | Optimize for qualified bookings, not raw traffic. Do not send customer names/email/address to analytics. |
| Mobile performance | PageSpeed Insights; Search Console Core Web Vitals when field data exists | Prioritize real LCP/CLS/INP issues. Build success alone is not a performance score. |
| Local discovery and contact actions | Business Profile Performance | Track Maps separately from website organic results. Distance limits local visibility. |

Do not claim a numeric ranking gain without baseline and follow-up observations. Search changes can take weeks or months; third-party search sampling does not establish an exact Google position.

## References

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide): descriptive content, crawlability and realistic evaluation times.
- [Google local ranking guidance](https://support.google.com/business/answer/7091): relevance, distance, popularity and accurate profiles.
- [Google LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business): required properties and deployment validation.

## Validation record

Production build and rendered-route checks are recorded after implementation below. Live rollout and account-level actions are pending; this document does not represent those as complete.

- `npm run build`: passed, including TypeScript validation and generation of all 15 static entries. Initial sandbox build could not fetch Google Fonts; network-enabled build succeeded.
- Rendered build artifacts: passed canonical checks on homepage, rental-details, availability and legal pages; noindex on booking and legacy info pages; one homepage H1; parseable JSON-LD with $175 offer; responsive image sources, dimensions and hero preload; five canonical sitemap entries; robots sitemap declaration and crawlable noindex routes.
- Checkout and confirmation noindex metadata passed compilation; their dynamic HTTP responses were not independently verified. No live payment or customer submission was performed.
- `git diff --check`: passed. No production deployment or Search Console/Business Profile changes were made.
