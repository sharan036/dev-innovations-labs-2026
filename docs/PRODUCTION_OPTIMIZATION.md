# Production optimization and acceptance — 3 December 2026 (IST)

## Baseline (live public website, before this candidate)

[Owner-shared PageSpeed Insights report, 3 December 2026](https://pagespeed.web.dev/analysis/https-devinnovations-co-in/cfew8454vs3q0mu6scy2op?form_factor=desktop), Lighthouse 13.6.0. These are lab measurements, not field Core Web Vitals or a performance guarantee. Report has no real-user field data.

| Lab metric | Desktop | Mobile |
| --- | ---: | ---: |
| Performance | 69 | 51 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 69 | 69 |
| FCP | 0.3 s | 1.0 s |
| LCP | 0.5 s | 4.1 s |
| TBT | 4,740 ms | 21,850 ms |
| CLS | 0.004 | 0 |
| Speed index | 1.3 s | 5.8 s |

Main-thread diagnostic: desktop 32.9 s, mobile 40.1 s, 20 long tasks each; report estimates 78 KiB unused JS and approximately 171 KiB logo-image savings. SEO failure is the intentional blocked indexing, not missing marketing pages. WebGL is a likely contributor to blocking, not a proven sole cause.

## Candidate changes

- Keep SSR headline, navigation, service content, original illustration and form descriptions immediately available. No full-page loader, SPA conversion or extra marketing routes.
- WebGL is now explicitly opt-in using the existing Play control. Static vector artwork remains visible while the deferred module loads, with an accessible skeleton/status indicator; an unsupported renderer falls back to affordable illustration motion. Rotation and theme remain available before and after loading. On-demand renderer reduces geometry/pixel density on smaller stages, throttles drawing, suspends scheduling when paused/offscreen/hidden, renders state changes once, and retains cleanup.
- Render the 288×288 optimized brand variant instead of sending the 2048×2048 source everywhere. Original logo remains for sharing and legacy links. The optimized image is 16,524 bytes versus 180,068 bytes (90.8% smaller when requested). Responsive work previews lazily load using tighter image sizes and tiny inline blur placeholders for the two owned screenshots. One-day cache for only brand/scene/work assets; no public caching of form or certificate data.
- Existing form gate still fails closed; availability checking has a small skeleton. Skip link focuses the main content and server field validation focuses the first erroneous field. Do not reset entered data or change submission contracts.
- Updated website notice to reflect the actual production submission flow and disclosed retention/consent gaps accurately. No change to product-specific legal pages. No fabricated retention, compliance or consent statements.
- Existing build-time indexing switch stays false by default. Website Cloud Build configuration makes the approved production switch explicit; noindex stays on private/operational routes and draft notice, API responses receive X-Robots-Tag. Sitemap remains canonical public paths only.
- Minimal uncached /api/health liveness endpoint; safe aggregate outcome logs (type, acknowledgment status, duration). Cloud Run will still have its own request logs, whose access and retention need review. No new tracking script, cookies, third-party analytics, vendor account or scheduled monitor.

## Release acceptance and measurement

1. Test candidate locally on Node 22 with clean install, lint, types, unit tests, build and Chromium Playwright. Run both default noindex and opted-in indexable builds and inspect canonical meta, robots.txt, sitemap.xml and operational noindex. No real submission, certificate lookup or write.
2. In mobile Chrome/desktop Safari and Chrome, check first-tap responsiveness, both themes, keyboard skip link/navigation, labels/focus, server error feedback, reduced motion, 3D Play/Pause/rotation, fallback, offscreen tab pause, layouts at 320/390/768/1440 px. Check actual mobile hardware; automated Lighthouse accessibility 100 does not establish full compliance.
3. After review, compare 3 independent PageSpeed runs each on mobile and desktop under similar conditions. Target scores ≥90, TBT ≤200 ms lab, LCP ≤2.5 s, CLS ≤0.1; targets, not promised results. Real-user Core Web Vitals: track p75 LCP, INP ≤200 ms and CLS. If residual JS blocking persists, inspect the Lighthouse treemap and DevTools trace; don't defer meaningful copy or hide it behind an overlay.
4. Keep prior Firebase Hosting release available. Only owner-approved production deployment enables search indexing and republishes pinned Hosting revision. Use Search Console domain verification (existing DNS only), submit https://devinnovations.co.in/sitemap.xml and inspect canonical homepage. Indexing is not guaranteed. No private IDs/URLs in the sitemap.

## Retention and privacy approval (owner action)

Website forms activated by owner: runtime revision dil-website-00002-7q2; status {enabled:true}, both controls verified in live browser on 3 December. Prior synthetic row readbacks remain evidence; do not create duplicate submissions. Contact's latest subject and uniqueness still lack separate readback. No conclusion of legal compliance.

Proposed policy for discussion, **not configured or approved**:

| Data | Proposed retention | Confirmation needed |
| --- | --- | --- |
| Inquiries | 180 days after closure unless business/legal need documented | Sheet and mailbox lifecycle |
| Unsuccessful applications | 90 days after decision, unless applicant agrees longer talent-pool retention | HR approval; Sheet/mail copy cleanup |
| Successful applications | Move to authorized employee record policy | HR policy and legal obligations |
| Certificate registry/artwork | While valid and necessary for verification; annual review; hide images on withdrawal where applicable | Recipient publication permission, bucket and legacy records |
| Application and request logs | 30-day operational target, subject to required minimums and actual Cloud Logging retention | Operator confirms effective policy |
| Consent/rights request evidence | Defined and approved period aligned with purpose and obligations | Consent version/time evidence not currently persisted; review compatible backend change |

Assign owner to review access/editor permissions, retention of Google Sheets exports/email/backups and logs, controller/processor contacts and grievance/access/correction/deletion/withdrawal procedure. Redact and avoid logging forms. Approve a concrete retention/deletion process and record consent evidence with compatible backend changes before calling the privacy work complete. No actual deletion, changes to sheet schema, access or legal compliance assertions are made here; review applicable requirements with qualified counsel. Existing [submission review](SUBMISSION_PRIVACY_REVIEW.md) tracks remaining abuse/idempotency/rights/consent risks.

## Cloud monitoring and analytics

Use the existing project Cloud Run service metrics before introducing third-party tracking:
- Cloud Monitoring → Cloud Run → dil-website and app: request count, 4xx/5xx rate, p95 latency, instance count, CPU and memory. Compare baseline over 7 days. Counts are requests, not unique visitors.
- Configure owner-approved uptime check against canonical /api/health (200 / status ok); this does not check Sheets. Alert on repeated liveness failures and investigate the backend separately. Review costs before enabling alerts/notifications.
- Logs Explorer filter: `resource.type="cloud_run_revision" resource.labels.service_name="dil-website" jsonPayload.event="submission_outcome"`. Aggregate acknowledged/unconfirmed by kind; no PII or unique-person claims. Log access/retention review remains essential.
- Search Console provides search impressions/clicks after indexing. Marketing analytics (e.g. GA4) is a separate opt-in decision only after privacy approval, no tracking credentials added here.

Official references: [Google Search Essentials](https://developers.google.com/search/docs/essentials/technical), [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview), [Cloud Run monitoring](https://cloud.google.com/run/docs/monitoring), [Cloud Run logging](https://cloud.google.com/run/docs/logging), [Web Vitals](https://web.dev/articles/vitals), [MeitY DPDP Rules](https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa?pageTitle=Digital-Personal-Data-Protection-Rules-2025).

## Candidate verification in this workspace

- Verified with the preserved locked dependencies on Node 24 (project supports Node >=22.18): ESLint, strict TypeScript, 41/41 unit tests; both default production build and standalone ALLOW_INDEXING=true build pass.
- Local HTTP smoke in both builds: all 12 checked routes/assets returned 200. Default homepage is noindex, empty sitemap, robots disallow; indexable build homepage index/follow, three canonical sitemap entries, operational routes and draft privacy notice still noindex. Liveness and submissions disabled responses are no-store. Optimized logo served 16,524 bytes with one-day cache policy; SSR has the fallback paused artwork and image blur data.
- Added Chromium regression checks for deferred 3D/loading skeleton, keyboard focus, logo/cache, validation focus, safe liveness and sitemap boundaries; updated former auto-play assumptions. The workspace's Chromium executable is missing and offline npm cache is incomplete (ENOTCACHED), so fresh E2E and clean installation are not claimed. Run full regression on the owner's Mac / CI prior to releasing. No new production Lighthouse score claimed.


## Verified production result — 3 December 2026 (IST)

After the owner built with `_ALLOW_INDEXING=true` and deployed the existing website service and Hosting release, a fresh PageSpeed Insights audit at 17:35 IST (Lighthouse 13.6.0) confirmed:

| Category | Baseline mobile → live | Baseline desktop → live |
| --- | ---: | ---: |
| Performance | 51 → 97 | 69 → 100 |
| Accessibility | 100 → 100 | 100 → 100 |
| Best practices | 100 → 100 | 100 → 100 |
| SEO | 69 → 100 | 69 → 100 |
| FCP | 1.0 → 1.0 s | 0.3 → 0.3 s |
| LCP | 4.1 → 2.5 s | 0.5 → 0.5 s |
| TBT | 21,850 → 20 ms | 4,740 → 10 ms |
| CLS | 0 → 0.041 | 0.004 → 0.005 |
| Speed index | 5.8 → 2.4 s | 1.3 → 0.3 s |

Fresh report: [mobile](https://pagespeed.web.dev/analysis/https-devinnovations-co-in/481un21qkwlsmjo5niptrk?form_factor=mobile) and [desktop](https://pagespeed.web.dev/analysis/https-devinnovations-co-in/481un21qkwlsmjo5niptrk?form_factor=desktop). Both have 10 passed automated SEO audits; structured-data validation remains a manual item. No field data is available. This is one lab run per form factor, not a claim of durable real-user Core Web Vitals, search ranking, or full accessibility compliance.

The public homepage now serves index/follow with the canonical custom domain; robots.txt permits crawling and advertises the sitemap with three canonical URLs (home, BeerMug privacy policy and terms). Admin login, verification landing page and website data-use notice remain noindex/nofollow; health and submission-status API responses retain noindex/nofollow and no-store. All ten checked public endpoints returned HTTP 200; health status is ok and submissions remain enabled. No real form submissions, certificate records, authentication or production data were accessed or changed during this verification. See [release record](WEBSITE_RELEASE.md).

The specific Lighthouse SEO target is achieved. Remaining quality work: Search Console sitemap submission and URL inspection, manual structured-data validation, repeated lab/field measurement and the outstanding privacy/release operations follow-ups. No additional source or deployment changes are needed to close the measured SEO target.


### Search Console follow-up (2026-12-03 IST)

Owner reported Google Search Console for the existing Domain property: sitemap last read 2026-12-03, 3 discovered pages, 0 discovered videos; homepage URL Inspection shows “URL is on Google”, “Page is indexed” and HTTPS passed. Homepage indexing and sitemap discovery are therefore owner-confirmed, not independently authenticated by the agent. The latest crawl timestamp, selected canonical, separate legal-page index status and re-index request are not yet supplied. Do not infer search ranking or indexing of all three URLs. Do not resubmit the sitemap or repeatedly request indexing.


Monitoring configuration and controlled activation are tracked in [PRODUCTION_MONITORING.md](PRODUCTION_MONITORING.md); no cloud monitoring resources or additional client tracking are provisioned by that preparation.

### Organic search baseline — owner screenshot (2026-12-03 IST)

Existing Domain property `devinnovations.co.in`; Performance, Search type Web (text), **3 months** selected. The visible chart spans approximately early September to early December 2026. This is historical Search Console evidence, not a 28-day report or measurement of the newly deployed website alone.

| Metric | Three-month baseline |
| --- | ---: |
| Total clicks | 20 |
| Total impressions | 787 |
| Average CTR | 2.5% |
| Average position | 18.6 |

The displayed CTR is consistent with 20/787. Most of this interval predates the December 3 production optimization and indexing-enabled build. The late-chart impression increase is descriptive only; do not attribute it to the new release. Average position is an aggregate search metric, not the rank for a particular query, and the 100/100 technical Lighthouse SEO audit is not a ranking guarantee.

Next: record the existing property's 28-day Web totals, Queries (clicks/impressions/CTR/position) and Pages summaries, then compare with a subsequent complete 28-day post-release window using the same filters. Prioritize high-impression relevant queries with relatively weak CTR or positions near the first results, after reviewing actual query intent. No new marketing routes, keyword stuffing, fabricated traffic targets, duplicate sitemap submission or external analytics without the owner's approval.

### Search query evidence and site-name candidate — 2026-12-03 IST

Owner's screenshot of the same three-month Web Queries report, sorted by clicks, exposes eight rows (not the complete query dataset). CTR below is derived from the visible counts; query positions were not shown.

| Query | Clicks | Impressions | Derived CTR |
| --- | ---: | ---: | ---: |
| devinnovations | 5 | 39 | 12.8% |
| dev innovations labs | 3 | 14 | 21.4% |
| devinnovation | 1 | 47 | 2.1% |
| dev innovations | 0 | 64 | 0% |
| devinsight | 0 | 19 | 0% |
| devinovations | 0 | 18 | 0% |
| devinovation | 0 | 13 | 0% |
| dev technosys | 0 | 12 | 0% |

Six apparent brand variants in these visible rows account for 9 clicks and 195 impressions, but some variants may refer to other entities. Do not treat all visible impressions as qualified brand demand or the table as exhaustive. Do not target unrelated brand terms or spelling variants. Query-level positions are needed to separate ranking from snippet/CTR issues; service-query demand has not been established.

The current canonical home already uses the official brand name in Organization markup and Open Graph, and accurately describes the six approved service capabilities. The missing independent `WebSite` markup is a concrete, low-risk search-appearance improvement: declare name `Dev Innovations Labs`, canonical URL and lowercase canonical domain fallback. [Google site-name guidance](https://developers.google.com/search/docs/appearance/site-names) recommends homepage WebSite structured data and domain fallback. Retain the Organization schema, title/description, all routes, crawl gating and visual design unchanged. No fake aliases, new route, search feature or keyword stuffing; no claim of a ranking or CTR improvement from schema alone.

Local candidate only; owner should include the small change in the next approved release rather than redeploy solely for speculative rankings. After that release, validate the canonical homepage schema, inspect search appearance after recrawl, and compare equivalent periods and query positions. Google controls the selected site name.

Verification: Node 24.22.3 (meets the package engine; production Node 22 CI remains separate), clean npm ci with ignored scripts, lint, strict TypeScript, 42/42 unit tests (95.91% measured line coverage across instrumented files), default preview and explicit ALLOW_INDEXING=true builds passed. Rendered HTML contains one WebSite node and retained Organization, existing canonical and correct robots metadata. Preview Playwright selection: eight HTTP-level tests passed (including both new site-name tests); seven visual tests could not launch because the environment Chromium binary is missing, and Playwright download returned HTTP 403. Indexable build: four targeted HTTP-level Playwright tests passed, including operational noindex/sitemap and safe liveness. No visual regression or live Google indexing claims are made; run full browser CI before merging/deploying.

### Preferred site-name live acceptance (2026-12-03 IST)

PR #19 merged at `c699cbb`; [GitHub Actions run 20](https://github.com/sharan036/dev-innovations-labs-2026/actions/runs/47112072945) successfully completed the full Web rebuild checks including browser install and Playwright. Owner's indexing-enabled Cloud Build and Firebase Hosting release succeeded. The canonical homepage now independently returns one WebSite node with the approved name and domain fallback alongside the original Organization; canonical and index/follow are intact. Ten public route checks returned 200 and sitemap still has three approved URLs; private/draft routes retain noindex. See [release evidence](WEBSITE_RELEASE.md#2026-12-03-ist--preferred-site-name-release).

This closes the markup implementation/live readback, not Google's selection of a site name, search rankings, CTR growth or a freshly measured Lighthouse score. Owner subsequently reported “URL is available to Google”, confirmed the exact new WebSite node in tested HTML (including `alternateName`), and requested indexing once on 2026-12-03 IST. Live-test eligibility is not evidence of the refreshed indexed version. Do not resubmit the sitemap or repeat the indexing request. The earlier attached legacy Vite HTML differs from the new homepage; independent readback showed the correct Next.js HTML with both schemas across browser and Google crawler user-agent strings, and the owner then confirmed the new schema in Search Console.

Next collect a 28-day baseline from Search Console Performance (Web): all four summary metrics, queries and pages with clicks, impressions, CTR and average position. Prefer exported aggregate rows if available, record the exact date range, and compare equal complete periods following confirmed recrawl. Query-level positions and service-query demand remain unproved; no speculative content change or third-party tracking required.

## Current audit reconciliation — 2026-12-04 IST

SEO01 implementation/technical Lighthouse target was already completed on 3 December. The owner confirmed sitemap discovery, homepage indexing/HTTPS, live tested WebSite markup and one indexing request. Keep three-month historical search data separate from a complete comparable 28-day window; verify refreshed index/site name and field Core Web Vitals when Google provides evidence. No additional technical SEO changes or duplicate indexing request are required merely to close a monitoring checkpoint. See [current project audit](PROJECT_AUDIT.md).
