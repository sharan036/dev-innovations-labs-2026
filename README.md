# Dev Innovations Labs — Website v2

**Building a brighter digital future.**

Dev Innovations Labs is a digital product engineering company. This repository contains the original company website and the rebuilt website v2, now live: a customer-facing platform for showcasing capabilities, client work and products, generating qualified inquiries, publishing genuine openings, and supporting secure operational workflows.

- **Website:** https://devinnovations.co.in/
- **Repository:** https://github.com/sharan036/dev-innovations-labs-2026
- **Active development:** `development`
- **Status (2026-12-04 IST):** Website v2 and existing backend are live; owner-confirmed health/availability, deployed notice v2 and matching consent forms passed. P01–P04 are complete at scoped operational/release level. The latest recorded internal audit is **77.5/100**; see [current project audit and remaining evidence](docs/PROJECT_AUDIT.md). Earlier Lighthouse measurements: SEO, accessibility and best practices 100/100 desktop/mobile, performance 100 desktop/97 mobile. Sitemap discovery, homepage indexing, and Google live URL test/request indexing accepted; final recrawl/field metrics remain follow-ups. Core admin/certificate workflows, scoped access hardening, memory fix and monitoring setup already accepted; only specific remaining verification/observation and S01 distributed protection remain. Legacy source retained.

**Production release / recovery:** [Safe Hosting-only restoration command](#production-hosting-restoration-nextjs).

**Editorial motion refresh (review candidate; includes the four-step process slider, restored service/portfolio grids, remaining section animations and a decorative cursor):** [Design notes](apps/web/DESIGN.md#editorial-motion-refresh--proposed-2026-12-12). Preview the `design/editorial-motion-refresh` branch at `/` using the normal `apps/web` development command. No production changes until approved.

## Documentation

| Document | Purpose |
| --- | --- |
| [PROJECT_MEMORY.md](PROJECT_MEMORY.md) | Living record of legacy architecture, decisions, risks, and progress |
| [Project audit — 77.5/100](docs/PROJECT_AUDIT.md) | Current score, accepted P01–P04, reconciled S01–S04 / F01 / O01–O03 / SEO01 evidence and remaining tasks |
| [Competitor research](docs/COMPETITOR_RESEARCH.md) | Seven public technology-company website benchmarks, sourced observations and DIL-specific opportunities |
| [Project hierarchy and architecture](docs/PROJECT_HIERARCHY.md) | Full sitemap, route structure, proposed code tree, integration/security boundaries, compatibility plan, and milestones |
| [Required ECC skills](docs/REQUIRED_SKILLS.md) | 12 project-local ECC-derived foundation playbooks, plus future recommendations |
| [Design system](apps/web/DESIGN.md) | Logo-derived colors, typography and layout direction |
| [Production optimization](docs/PRODUCTION_OPTIMIZATION.md) | Live PageSpeed and Search Console baselines, crawl controls, preferred site-name markup (live; Google live test and indexing request owner-confirmed), privacy/retention and monitoring readiness |
| [Privacy and security hardening](docs/PRIVACY_SECURITY_HARDENING.md) | Merged candidate, owner privacy decisions, access-hardening acceptance and remaining release gates |
| [Privacy rights and retention](docs/PRIVACY_RIGHTS_AND_RETENTION.md) | Approved operating design, draft rights process and versioned consent release gates |
| [Optional résumé upload candidate](docs/RESUME_UPLOADS.md) | Private PDF uploads, scanning, retention and activation checklist (disabled by default) |
| [Production monitoring](docs/PRODUCTION_MONITORING.md) | Cloud Run dashboard, canonical uptime check, six enabled alert policies, live-data verification (budget excluded by owner) |
| [Architecture decisions](docs/adr/README.md) | Architecture decision records |

## 1. Vision

Create a credible, distinctive, responsive website for startups and businesses looking for engineering partners. It should help visitors understand what we build, see genuine delivery evidence, and contact us easily.

Marketing voice: inspired by the existing DIL website, use positive, partnership-led messaging that emphasizes business goals, innovation and dependable delivery. Keep claims grounded in approved capabilities and preserve factual disclosures.

Proposed business positioning: **digital product engineering** with a focus on web/mobile development, product design, AI & automation, cloud/DevOps and Web3. Confirm additional specialties, portfolio details, team claims and published offers with the owner before launch.

## 2. Website modules

| Module | Purpose |
| --- | --- |
| Home (`/`) | Single marketing page: brand promise, services, work, products, process, about, hiring and contact |
| `/#services` | Six existing capability summaries |
| `/#work`, `/#products` | Approved projects and products, genuine images and official links |
| `/#process`, `/#about` | Delivery approach and company overview |
| `/#hiring` | Career-interest form, ten legacy role IDs; optional PDF upload candidate gated off pending approval; role availability must be confirmed |
| `/#contact` | Validated inquiry form and original email/WhatsApp alternatives |
| Legal / data use | Existing BeerMug Filling app policy and terms at original URLs; separate website data-use preview notice |
| Certificate verification | Preserve existing QR links and minimal public verification (planned) |
| Insights | Only if approved, with genuine distinct original content |
| Admin | Later, fully authorized internal workflows; never release the prototype insecurely |

**Single-page decision:** The owner has rejected separate marketing directory and detail pages that duplicate existing homepage sections. Former service URLs redirect temporarily to `/#services`; they are not additional pages. No duplicate work, product, company, process, hiring or contact pages will be built. Separate routes require approval and a distinct purpose.

## 3. Architecture and recommended stack

| Area | Proposed v2 approach |
| --- | --- |
| Framework | Next.js App Router with compatible stable React and strict TypeScript |
| Styling | Tailwind CSS, own reusable design system, accessible primitives and restrained motion |
| Content | Typed source-controlled content initially; add MDX/CMS only if justified |
| SEO | Framework-rendered HTML, unique metadata, canonical links, sitemap, accurate structured data |
| Backend | Server-only integration and validation layer; audit existing Cloud Run services before migration |
| Authentication | Verified server-side authentication, authorization, MFA/session lifecycle and audit controls |
| Persistence | Preserve existing API/data contracts; consider PostgreSQL/object storage only if a replacement backend is approved |
| Testing | ESLint, TypeScript checks, unit/integration tests and Playwright smoke tests |
| Hosting | Existing Firebase Hosting site with a pinned Cloud Run Next.js runtime (`dil-website`); existing backend `app` remains separate. |

Next.js App Router, React, strict TypeScript, Tailwind and typed content are implemented for the landing page. Backend, authentication, persistence and hosting changes remain proposed.

## 4. Project organization

```text
dev-innovations-labs-2026/
├── README.md
├── PROJECT_MEMORY.md
├── docs/
│   ├── COMPETITOR_RESEARCH.md
│   └── PROJECT_HIERARCHY.md
├── apps/web/                       # new rebuild, isolated from legacy
│   ├── public/                     # brand and optimized media
│   ├── src/
│   │   ├── app/                    # Next.js routes and server handlers
│   │   ├── components/             # design system and shared sections
│   │   ├── features/               # domain-specific functionality
│   │   ├── content/                # approved site content
│   │   ├── config/                 # site/navigation settings
│   │   ├── schemas/                # shared validation
│   │   ├── server/                 # protected integration/auth code
│   │   ├── lib/                    # pure utilities
│   │   └── types/
│   └── tests/
├── .github/workflows/              # scoped web CI (no deployment)
└── root legacy Vite app             # preserved until the new site is validated
```

[View detailed page and folder hierarchy](docs/PROJECT_HIERARCHY.md).

The tree above includes future directories; the current app implements `app/`, `components/`, `content/`, `public/`, and `tests/`. Project-level guidance is in `AGENTS.md` and `.agents/skills/`.

## 5. Development setup

Clone and switch to the ongoing development branch:

```sh
git clone https://github.com/sharan036/dev-innovations-labs-2026.git
cd dev-innovations-labs-2026
git switch development
```

### Current legacy app

The existing root Vite app is still present. Use a supported Node version compatible with its Vite dependency; the baseline build has not yet been verified.

```sh
npm ci
npm run dev
# Local legacy preview: http://localhost:8080
npm run lint
npx tsc --noEmit -p tsconfig.app.json
npm run build
```

### New app (recommended)

Use Node.js 24 (tested with 24.22.3) and the app-specific npm lockfile. The landing page uses Next.js 16, React 19, strict TypeScript, Tailwind CSS 4, local variable fonts, the supplied logo and a progressively enhanced Three.js particle illustration. The two apps are independent.

```sh
cd apps/web
npm ci
npm run dev
# Open http://localhost:3000
```

If Next.js reports `Can't resolve 'three'` after pulling changes, stop the running dev server, then run `npm ci` and `npm run dev:clean` from `apps/web/`. The normal `npm run dev` preflight checks the local pinned Three.js package and refreshes only generated `.next/dev` output when the package manifest, lockfile, or Node environment changes. `dev:clean` explicitly refreshes dev output; production build output is preserved.

Verification and local production preview:

```sh
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run start
```

The first page has navigation, six capability summaries, six selected projects (HeartFelt, TheROAC, DIL Agent, LeadOps, ChatBridge and MODRAN), the Purrcels product spotlight, process, about, hiring and contact links. Agent, LeadOps, ChatBridge and MODRAN use the owner-provided destinations; MODRAN links to the [SoulBound Flare web app](https://soulbound-flare.vercel.app/). HeartFelt and TheROAC use fresh screenshots captured from their public homepages; the four newer cards use labeled conceptual illustrations, not product screenshots. Hiring and inquiry forms now live on the homepage, with email and WhatsApp alternatives. The homepage is the only marketing page; `/careers` temporarily redirects to `/#hiring`. The original BeerMug Filling policy and terms are preserved at their existing URLs. A separate preview data-use notice describes the website forms; a final website privacy/retention review and live secure administration acceptance remain pending. Search engines and live submission forwarding are disabled by default; see `.env.example` and the integration notes below.

### Contact and hiring integration

The candidate server-side `POST /api/contact` (JSON forwarded to `/contactus/consent-v1`) and `POST /api/hiring` (multipart forwarded to `/hiring/consent-v1`) adapters use the existing backend with a new, disabled-by-default versioned consent contract. **Do not deploy this candidate until matching backend/schema and notice approval.** The separately releasable P01 candidate retains the original endpoints. No Google Sheet or tab is created, renamed, cleared or directly accessed. The backend remains responsible for its existing sheet/tab routing, and that private mapping has not been independently verified. Contact and hiring payloads stay distinct because their legacy schemas differ.

- Contact: name, email, subject/service and project details.
- Hiring: legacy role ID, name, email, phone, LinkedIn and cover letter (no résumé uploads). Role title and location are derived on the server from the original registry; the list represents career interests rather than a verified set of vacancies.
- Both: required affirmative consent and current notice version, honeypot, origin/size/field validation, a small per-instance request cap, timed server-side forwarding, accessible pending/error/success states, no automatic mutation retries or exposure of upstream errors. Automated tests use fictional payloads and mocks; separately authorized synthetic live integration records have been checked by the owner.

`DIL_SUBMISSIONS_ENABLED=false` is the safe preview default. The homepage forms stay disabled until the no-store runtime status endpoint confirms that forwarding is enabled, including when JavaScript or the status request fails. The status response is not a Sheet health check. After confirming the actual backend sheet/tab mapping, write permissions, raw spreadsheet cell handling, privacy, résumé scanning/storage/retention, and production abuse protection, set the server-only `DIL_SUBMISSIONS_ENABLED=true` on the approved runtime. Do not add sheet credentials or IDs to the browser or public repo. The existing backend does the actual write; no new database or service is required. Avoid real submissions in tests. The deployed backend checks a single-row Sheets acknowledgement before returning success. A timeout can still leave an uncertain result: check records before retrying. If forwarding is unavailable, use email/WhatsApp. See [ADR 0006](docs/adr/0006-homepage-submissions.md) and the [integration and privacy release review](docs/SUBMISSION_PRIVACY_REVIEW.md) for the staging test plan and outstanding gates.

### Existing legal content and URL compatibility

The rebuilt site preserves `/privacy-policy` and `/terms` as the original **BeerMug Filling mobile app** policy and terms (the policy date remains 2024-02-06). Text and external links are carried over from the legacy repository without rewriting or asserting that they apply to the company website. Footer links identify their product scope. The separate `/legal/privacy` website data-use notice is an accurate preview disclosure, accessible from both forms in a new tab without clearing the visitor’s entries; it is not a final approved legal policy. Final website privacy/retention, data processing, hosting and applicable legal review remain required before activation. The preview website data-use notice stays noindex. With approved indexing enabled, the sitemap lists the homepage and the two legacy product documents, not the draft website notice.

Legacy `/projects` redirects temporarily to `/#work`; the older `/#projects` fragment also has a target at the work section. No new project directory. The legacy data analytics and cybersecurity scope, verification QR links and private admin operations still require compatibility/security review before cutover.

### Appearance

The restored dark landing page remains the default. The sun/moon button in the header switches between dark and light appearance; the selection is saved in browser storage. Both themes retain the original layout, logo, imagery, copy, portfolio and particle-scene interactions. The daylight edition changes colors only (including the static scene fallback and WebGL materials), with no additional dependencies. See [ADR 0003](docs/adr/0003-local-appearance.md).

### Header motion

The navigation now stays fixed, gains a frosted brand-colored surface after the initial scroll, slides out when deliberately scrolling down beyond 120px and returns on upward scrolling. Desktop labels roll to a cyan accent on hover or keyboard focus, and the current section is underlined. The original responsive menu has a right-to-left reveal and an animated close icon. Reduced-motion preferences disable the rolling and automatic hiding; keyboard focus always reveals the bar. Both appearance modes are supported without a new dependency.

### Refresh live portfolio screenshots

The two live-homepage images are local JPEG assets, so the landing page never embeds a third-party live iframe or calls a screenshot service at runtime. To update them from the current public websites:

```sh
cd apps/web
npm ci
npx playwright install chromium
npm run refresh:portfolio
```

The on-demand Playwright script opens each public homepage at 1440×900 and waits for the expected heading, fonts and visible images. It saves both captures before replacing the existing JPEGs. Visually review the images and commit them only when both are correct. No screenshot service or API key is required; this command needs access to the public sites.

## 6. Roadmap

- [x] Review legacy repository and preserve the latest existing work on `development`.
- [x] Create a persistent project memory.
- [x] Research competitor websites and define rebuild requirements and information architecture.
- [x] M1 — scaffold the isolated new application, original design system and CI configuration.
- [x] M2 — implement the single-page marketing website with service, work, product, process, about, hiring and contact sections; owner-approved content and legacy compatibility review remain before release.
- [ ] M3 — conversion and legal (homepage contact and hiring UI + existing API adapters implemented with mock verification; owner-confirmed contact and hiring readback; latest contact row/subject and uniqueness, final privacy/consent/retention and abuse gates pending; legacy app legal content and preview website data-use notice implemented; final legal review remains pending).
- [x] M4 — core secure certificate administration implemented and deployed; owner confirmed live-domain administrator login, TOTP, certificate count and secure administration tested, with earlier live PNG upload/display acceptance. Detailed hide/duplicate/negative acceptance and effective-role/recipient-permission/retention review remain separate security follow-ups unless the owner supplies evidence; do not repeat successful general tests.
- [ ] M5 — local regression passed; live public routes and theme smoke passed. Enable indexing only in an approved production build, verify sitemap/robots, and complete production accessibility/performance monitoring.
- [ ] M6 — owner-authorized live cutover completed and public custom domain plus both Firebase aliases verified; record the previous Hosting release/rollback reference and monitoring evidence; owner reports core authenticated production tests completed.

## 7. Contribution and release rules

1. Read [PROJECT_MEMORY.md](PROJECT_MEMORY.md) and [PROJECT_HIERARCHY.md](docs/PROJECT_HIERARCHY.md) before implementation. Update the memory when milestones, architecture decisions or evidence change.
2. Keep marketing content on the homepage, with no duplicate directory/detail pages. Use `development` as the integration branch; use focused topic branches for substantial changes. Keep existing `main` and `feature/services-page` history intact.
3. No credentials, real applicant/customer records or private security findings in this public repository. Use environment configuration and safe test fixtures. Treat the legacy admin/auth prototype as a release blocker until privately reviewed and secured.
4. Build original designs and copy. Use only approved company information, genuine projects, real results and owned/authorized imagery; no competitor content or unsupported claims.
5. Retain the canonical domain, legacy legal URLs, public certificate verification links, existing backend contracts and data until migration has been tested and approved.
6. Run install, lint, type-check, tests where available and production build; document actual results. Test on staging and don't send real production submissions as tests.
7. Do not automatically deploy from this branch or change DNS, production hosting, backend records or payment/product systems. Release requires an explicit approval and a reversible cutover.

This repository is the company website project, not the source repository for its individual products.

### Secure administration and certificate verification (M4 candidate)

The rebuilt site preserves the legacy administration entry points through `/admin-login` and public QR links via `/verify/[certId]`. The portal uses managed Google sign-in and TOTP, a no-store same-origin proxy to the existing secured backend, and authenticated certificate listing/issuance. New certificate IDs are registered by the backend before generating downloadable QR codes; optional template composition is local to the browser. Public registry metadata omits recipient information. Separately authorized certificate artwork may be shown on its verification URL.

Preview defaults are safe: `DIL_SECURE_OPERATIONS_ENABLED=false` and `DIL_CERTIFICATE_VERIFICATION_ENABLED=false`. Configure the public Firebase web-app values documented in `apps/web/.env.example` only after the owner-approved backend/Auth rollout. Managed TOTP requires Firebase Authentication with Identity Platform; no cloud upgrade or production deployment is performed by this branch. The backend must enforce signed-token verification, authorized UIDs and TOTP on every private operation; the proxy is not a substitute for backend authorization. See [ADR 0008](docs/adr/0008-managed-admin-and-certificate-verification.md).

### Release candidate and hosting

The rebuilt site requires a Next.js server for authenticated operations, verification and submission adapters. The legacy root Firebase Hosting configuration remains intact for reference. `apps/web/Dockerfile` builds a non-root standalone Node 22 server, with local environment files excluded from the build/upload. The owner deployed Cloud Run `dil-website` and used the separate `firebase.next-preview.json` rewrite configuration to publish to the existing live Hosting site; the filename does not determine the Hosting channel. Keep the pinned revision and rollback plan for future changes. As verified on 2026-12-07 IST, the live homepage allows indexing and submissions are enabled; résumé upload activation remains separately gated. See [release checklist and post-launch status](docs/WEBSITE_RELEASE.md).

### Production Hosting restoration (Next.js)

**Do not run bare `firebase deploy --only hosting` from the repository root.** The default `firebase.json` still publishes the legacy Vite `dist/` output; production Next.js uses `firebase.next-preview.json`, which rewrites requests to the pinned `dil-website` Cloud Run revision. A Hosting release can replace the public website even when the new Cloud Run service is healthy.

Run the following owner-approved recovery procedure from the repository root (the `dev036` checkout on the owner's Mac) when the existing Cloud Run website is healthy but Hosting is serving the legacy site. Use the authenticated Firebase CLI (verified with 15.37.0) and Node.js 22.21.1 via nvm. Confirm the latest ready Cloud Run revision is the intended production revision before deploying, because Hosting pins the latest revision. This is a **live Hosting-only deployment**, not a new Cloud Run build or backend release.

```bash
nvm use v22.21.1

bash <<'RESTORE'
set -euo pipefail

PROJECT=beermuggame-e46d3
DEPLOY_DIR="$(mktemp -d)"
trap 'rm -rf "$DEPLOY_DIR"' EXIT

git fetch origin main

git archive origin/main \
  apps/web/public \
  firebase.next-preview.json |
  tar -x -C "$DEPLOY_DIR"

curl -fsS \
  https://dil-website-775877524546.us-central1.run.app/api/health |
  python3 -c 'import json,sys; assert json.load(sys.stdin)["status"] == "ok"; print("Cloud Run health: PASS")'

(
  cd "$DEPLOY_DIR"

  firebase deploy --only hosting \
    --config firebase.next-preview.json \
    --project "$PROJECT"
)

curl -fsS https://devinnovations.co.in/ |
  python3 -c 'import sys; assert "/_next/static/" in sys.stdin.read(); print("New website: PASS")'

curl -fsS https://devinnovations.co.in/api/health |
  python3 -c 'import json,sys; assert json.load(sys.stdin)["status"] == "ok"; print("Production health: PASS")'

curl -fsS https://devinnovations.co.in/legal/privacy |
  python3 -c 'import sys; assert "dil-website-v3" in sys.stdin.read(); print("Privacy notice v3: PASS")'

echo "Production restoration: PASS"
RESTORE
```

The command uses committed `origin/main` assets/configuration, excludes local uncommitted changes, and removes its temporary deployment directory on exit. Do not use `git restore` or `git clean` to prepare this release. Do not rerun blindly if a verification fails; check the active Hosting release and the intended Cloud Run revision. Keep the previous known-good Hosting release available for rollback.

**Verified 2026-12-07 IST:** the owner restored the public site with this procedure; independent read-only checks then passed for the custom domain, Firebase Hosting alias, direct Cloud Run homepage, JSON health, submission-status availability, privacy notice v3, robots.txt and the canonical sitemap (8/8). No new website image, backend release, real form submissions or test records were required. The earlier legacy-serving regression was confirmed, but the exact initiating release type/account remains to be verified in Firebase Hosting release history.

### Branded credential tools

The admin sign-in, authenticator setup/challenge, private certificate workspace and public certificate lookup now share the landing page's logo, typography, cyan accents, adaptive surfaces and remembered dark/light appearance. The registry supports local search of loaded certificates, status-aware totals, issuance with QR export and optional browser-local template composition. Public verification links from the homepage footer and continues to support the legacy QR URL. No authentication or API contract changes; live owner enrollment, actual certificate checks and production deployment remain release gates. Test-only presentation fixtures use synthetic data and do not expose a runtime login bypass.


To review all authenticated UI states before real enrollment, run `npm run test:operations-ui` from `apps/web` after installing Playwright Chromium. This creates an isolated local-only test copy and captures synthetic desktop/mobile screenshots in the same disposable directory; it does not use Firebase credentials or execute real mutations. `npm run test:e2e` exercises the normal app without fixture routes and sends its screenshots/traces to its own temporary directory. Both runners remove their run-owned output after success, failure or normal termination. Use the managed commands, not a direct persistent-output Playwright invocation. No test dumps, traces or raw records are retained; see AGENTS.md. A hard kill or power loss can require scoped manual cleanup.

### Certificate image, PDF and private Drive export

From `/admin-login`, complete Google sign-in and managed TOTP, then **select an existing certificate** or issue a new one. Upload a PNG/JPEG template (10 MB, 16 megapixels, at least 200 × 200) to compose its canonical verification QR at the bottom-right. Preview the result, download the original-resolution PNG or a one-page PDF preserving its aspect ratio, or explicitly save the composed PNG to your Google Drive. Re-exporting an existing certificate never adds a duplicate Sheets record. Source templates, generated PDFs, QR data and Drive tokens are not sent to the website backend or stored in browser persistence.

Drive upload is optional and off by default. Enable the [Google Drive API](https://console.cloud.google.com/apis/library/drive.googleapis.com?project=beermuggame-e46d3), then create a **Web application** OAuth client via Google Auth Platform in the approved project. Configure the app branding, consent audience/test users as appropriate and the non-sensitive `https://www.googleapis.com/auth/drive.file` scope. Add exact authorized JavaScript origins `http://localhost`, `http://localhost:3000`, and the approved production origin `https://devinnovations.co.in`. For local use set in `apps/web/.env.local`:

```env
DIL_CERTIFICATE_DRIVE_ENABLED=true
GOOGLE_DRIVE_WEB_CLIENT_ID=YOUR_WEB_CLIENT_ID.apps.googleusercontent.com
```

Do not add a client secret or service account key. Restart Next.js after changing local configuration. On **Save PNG to Drive**, Google prompts for consent to create files in the selected account. The app rechecks the secure administrator session, then transfers only the composed PNG directly to Google using a short-lived access token and the `drive.file` scope. New files use the selected account's My Drive defaults; the app does not publish them or create sharing permissions. Verify account and sharing/retention policy before uploading real recipient artwork. Successful uploads expose the confirmed Drive file link; uncertain results are not retried automatically. Check Drive before retrying. Local PNG/PDF exports remain available even without OAuth setup. The legacy placeholder upload endpoint is intentionally not used. See [ADR 0010](docs/adr/0010-private-certificate-artwork-export.md).

### Private Cloud Storage certificate archive

The optional primary archive saves the composed PNG (up to 8 MiB) under `gs://dil-certificates-775877524546/certificates/dil-v2/<certId>.png` from the same authenticated workspace. It never replaces existing objects or changes old certificates. The server forwards bytes only after TOTP verification to the fixed backend archive route; the backend verifies the registered certificate and uses a create-only Cloud Storage write. No browser Storage credentials or Drive consent is needed. PNG/PDF downloads remain local; Google Drive export stays optional and is hidden when unconfigured.

Enable only after deploying the matching Dev-backend archive route and approving the dedicated certificate bucket's privacy, effective IAM, uniform access, public access prevention and retention. The existing Cloud Functions runtime identity needs a conditional custom role with object create/get/update restricted to the archive prefix; verify uniform bucket access and public access prevention. Existing inherited roles need separate review. Do not change existing bucket access/rules blindly. See the backend README and [ADR 0011](docs/adr/0011-private-certificate-cloud-archive.md). In `apps/web/.env.local`:

```env
DIL_CERTIFICATE_STORAGE_ENABLED=true
```

Restart Next.js. Select a registered synthetic certificate, upload a template, preview its QR and choose **Save PNG to certificate storage**. Confirm the exact archived path in Cloud Console and that other users cannot read it. Check storage before retrying an uncertain result. Both flags default off; staging proof and owner privacy approval are still required.

### Show archived PNG on certificate verification

The matching backend supports an optional revocable public image preview. Enable `DIL_CERTIFICATE_PUBLIC_IMAGE_ENABLED=true` in the backend and website only after the approved bucket and prefix-specific read/metadata-update IAM configuration in the backend README are verified. Keep `DIL_CERTIFICATE_STORAGE_ENABLED=true` and `DIL_CERTIFICATE_VERIFICATION_ENABLED=true` on the website. All flags remain off by default.

In the administrator portal select the **existing certificate ID**, archive its PNG once if missing, then confirm recipient permission and click **Publish image**. The existing `/verify/<certId>` page displays the original archived PNG below the valid certificate details in either theme. **Hide image** withdraws future public display without deleting the file or changing the spreadsheet. PDFs and local downloads are unchanged. No bucket URL or Drive OAuth token is exposed; the fixed same-origin image route verifies the ID and publication server-side. No private archive is automatically published. Previous Drive-only files are not migrated. See [ADR 0012](docs/adr/0012-opt-in-public-certificate-images.md).

### P02–P04 owner policy adoption (2026-12-04 IST)

The owner adopted monthly retention/rights review and approved responsible organization, privacy contact, adult-only recruitment, overseas processing disclosure and optional hiring phone/LinkedIn. The matched `dil-website-v2` candidate supersedes the dormant v1 notice without changing the versioned route URLs or existing Sheet column order. See [privacy policy and rights operations](docs/PRIVACY_RIGHTS_AND_RETENTION.md) and [production acceptance checklist](docs/PRIVACY_ACCEPTANCE.md). Owner later confirmed retention inventory and rights operations, manually verified spare columns and initialized the consent headers, and approved activation. Production acceptance was recorded on 2026-12-04 IST in the [evidence checklist](docs/PRIVACY_ACCEPTANCE.md#production-acceptance-evidence--2026-12-04-ist): backend `app-00027-wez`, website `dil-website-00008-lwh`, consent gate true, pinned Hosting release and live v2 notice/forms passed. Internal P02–P04 checkpoints complete; project audit 77.5/100 (up from 70). No synthetic production submissions or real historical record changes were undertaken by this release; legal review and actual receipt outcome monitoring continue.
