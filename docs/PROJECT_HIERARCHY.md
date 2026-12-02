# Website project hierarchy and architecture — rebuild v2

Status: **M1 foundation and M2 single-page marketing implemented; M3 forms and legal compatibility implemented with live forwarding/review gated.**
Date: 2026-12-02 (IST)  
Branch: `development`  
Canonical public domain: https://devinnovations.co.in/

Current implementation: `/` with section anchors `#services`, `#work`, `#products`, `#process`, `#about`, `#hiring` and `#contact`; also legacy app policies, the website data-use notice, POST contact/hiring adapters (forwarding disabled by default), 404, robots and sitemap. Former service URLs, careers and projects redirect to their homepage anchors. Future functional routes and proposed directories are marked below.

## 1. Information architecture

The owner-approved architecture is a single marketing page. Do not create extra pages that repeat the same sections. Legal compatibility routes are implemented; remaining functional and distinct-content routes are candidates for later approved milestones.

```text
Dev Innovations Labs
├── Home                                  /
│   ├── Hero and navigation               #home
│   ├── Services (six capabilities)      #services
│   ├── Work (selected projects)          #work
│   ├── Products                          #products
│   ├── Process                           #process
│   ├── About                             #about
│   ├── Hiring / career interests         #hiring
│   └── Contact / project inquiry        #contact
├── Legal / data use (implemented)
│   ├── BeerMug Filling app policy/terms   /privacy-policy, /terms
│   └── Website preview data-use notice   /legal/privacy
├── Certificate verification (gated)      /verify, /verify/[certId]
├── Insights (only approved articles)      /insights[/[slug]]
└── Admin (private, gated release)         /admin-login
```

Navigation remains anchor-based on the homepage, with the primary "Start a project" action pointing to contact. Former service routes are temporary redirects to the services section rather than pages. Exclude private, unapproved and empty routes from navigation and the sitemap. No standalone services, projects, products, about, process, hiring or contact marketing pages.

### Homepage section hierarchy

1. Header/navigation and primary contact action.
2. Original hero: brand promise, supporting proposition, primary Start a project and secondary Explore our work action.
3. Verified introduction/trust evidence (not placeholder logos or fake metrics).
4. Core capabilities with focused service cards.
5. Selected client work with outcome and challenge.
6. Our products (approved details, external product/store link).
7. Delivery method: Discover → Design → Build → Validate → Launch → Improve.
8. Why DIL: accountable engineering and support; genuine proof where available.
9. Approved testimonials and insights (omit until sufficient genuine content).
10. Hiring and career-interest form with vetted role choices.
11. Final consultation CTA, validated inquiry form, direct contact details and footer.

### Content guidance

- Keep capability summaries, approved proof of work and product information within their homepage sections. Use real images, verified claims and external product links as appropriate.
- Separate routes below are conditional on owner approval and genuinely distinct content.
- Hiring: reuse the legacy role IDs as career interests, disclose that availability is unconfirmed, and keep the application in the homepage section. Never claim salary or benefits without owner approval.
- Article: title, author/attribution, published/updated dates, reading content, related service or project and sharing metadata.

## 2. Proposed application architecture

Recommendation: Next.js App Router + compatible stable React and TypeScript in strict mode, Tailwind CSS and accessible reusable components. Keep the old site's brand assets where useful, create new design tokens/components rather than migrate its layout wholesale.

Why: the public homepage benefits from framework-rendered static HTML and accurate metadata; public verification and private admin may require dynamic server rendering and authenticated APIs. The App Router supports grouping pages without altering URLs. Avoid a client-only SPA for the new public content.

Initially place the fresh app under `apps/web/`, with its own package.json/lockfile and build/test commands. This is an isolation strategy, not a requirement to introduce a complex monorepo. The existing root Vite app remains untouched and runnable during the transition. Use a supported Node LTS version compatible with the selected framework release and pin exact resolved dependencies during scaffolding; do not commit a speculative lockfile.

```text
dev-innovations-labs-2026/
├── README.md
├── PROJECT_MEMORY.md
├── docs/
│   ├── COMPETITOR_RESEARCH.md
│   └── PROJECT_HIERARCHY.md
├── apps/
│   └── web/                             # isolated new Next.js app
│       ├── package.json
│       ├── package-lock.json
│       ├── next.config.ts
│       ├── tsconfig.json
│       ├── eslint.config.mjs
│       ├── postcss.config.mjs
│       ├── .env.example                # names/placeholders only
│       ├── .gitignore
│       ├── public/
│       │   ├── brand/
│       │   ├── images/
│       │   └── icons/
│       ├── src/
│       │   ├── app/
│       │   │   ├── layout.tsx          # shared root providers/metadata
│       │   │   ├── globals.css        # brand tokens
│       │   │   ├── not-found.tsx
│       │   │   ├── error.tsx
│       │   │   ├── robots.ts
│       │   │   ├── sitemap.ts
│       │   │   ├── page.tsx            # single marketing homepage
│       │   │   ├── legal/privacy/page.tsx  # implemented preview disclosure
│       │   │   ├── privacy-policy/page.tsx  # preserved app policy
│       │   │   ├── terms/page.tsx           # preserved app terms
│       │   │   ├── (distinct)/         # future approved routes only
│       │   │   │   └── insights/
│       │   │   │       ├── page.tsx
│       │   │   │       └── [slug]/page.tsx
│       │   │   ├── verify/[certId]/page.tsx
│       │   │   ├── (auth)/admin/login/page.tsx
│       │   │   ├── (private)/admin/    # later; server authorization
│       │   │   │   ├── layout.tsx
│       │   │   │   ├── page.tsx
│       │   │   │   ├── inquiries/page.tsx
│       │   │   │   ├── applications/page.tsx
│       │   │   │   └── certificates/page.tsx
│       │   │   └── api/                # server-side request boundaries
│       │   │       ├── contact/route.ts
│       │   │       ├── hiring/route.ts
│       │   │       ├── verify/[certId]/route.ts
│       │   │       └── admin/...        # only after security/API design
│       │   ├── components/
│       │   │   ├── ui/                # buttons, inputs, cards, dialog
│       │   │   ├── layout/            # header, navigation, footer
│       │   │   ├── sections/          # original hero, trust, CTA etc.
│       │   │   └── motion/            # small, lazy progressive effects
│       │   ├── features/
│       │   │   ├── inquiries/
│       │   │   ├── careers/
│       │   │   ├── insights/
│       │   │   └── certificates/
│       │   ├── content/               # curated typed content / MDX if needed
│       │   │   ├── services/
│       │   │   ├── projects/
│       │   │   ├── products/
│       │   │   ├── jobs/
│       │   │   └── articles/
│       │   ├── config/                # navigation, public URLs, site settings
│       │   ├── schemas/               # shared validation contracts
│       │   ├── server/                # server-only code
│       │   │   ├── auth/
│       │   │   ├── integrations/
│       │   │   ├── repositories/
│       │   │   ├── security/
│       │   │   └── env.ts
│       │   ├── lib/                   # pure helpers (SEO, dates, class names)
│       │   └── types/
│       └── tests/
│           ├── unit/
│           ├── integration/
│           └── e2e/
├── .github/workflows/                 # scoped CI, no autonomous deploy
└── existing root src/, public/, package.json, firebase.json, etc.
                                       # retained legacy app until safe cutover
```

Do not create placeholder folders or routes just to match this tree. Add working feature modules only as milestones need them. CSS/Tailwind setup follows the selected stable version's official configuration. Separate route handlers from data/domain operations; use server-only imports for credentials and backend integrations. Keep interactive client components small.

## 3. Integration and security boundaries

```text
Browser / public site
    ├── statically rendered marketing homepage
    ├── validated inquiry/application/verification requests
    └── authenticated admin UI (later)
                     │
                  Next.js server
                     │  validate, authorize, rate limit, log safely
                     ▼
      authorized existing backend / approved replacement
               ├── inquiries and jobs/applications
               ├── certificates and minimal public verification
               ├── protected object storage for files
               └── authoritative data store
```

- Audit existing Cloud Run APIs, authentication and data ownership before deciding whether to retain, proxy or rebuild. Keep authoritative records in their current systems until a separately approved migration. No direct browser secrets. Do not add new database infrastructure by default; PostgreSQL is a reasonable candidate only if a new backend is warranted.
- Authentication/session/MFA and authorization must be enforced server-side at every relevant endpoint. Secure cookies and expiry, CSRF protection where applicable, least-privilege roles, audit trail, rate limits, rigorous validation, safe logging and secrets rotation. No admin area may launch without verified controls; keep private findings outside this public repo.
- Contact: implemented same-origin bounded form route, field validation, consent, honeypot, per-instance cap and timed forwarding to the existing `/contactus` JSON contract. Live forwarding is disabled by default. The backend and hosting still need verified abuse handling, spreadsheet RAW writes and privacy controls.
- Hiring: implemented a homepage role-interest form and `/api/hiring` adapter to the legacy multipart contract, preserving IDs/titles/location and the backend-owned sheet/tab. Optional PDF has size, extension, MIME and signature checks. Before enabling forwarding, verify actual sheet routing, private storage, scanning/retention, recruiter-only access and data handling. No new sheet, tab or direct browser credentials.
- Certificates: server-generated unique IDs and authenticated issuance, private artifact storage where appropriate, minimal public verification, no exposure of internal lists or applicant data. Do not migrate real records through fixtures.
- M4 candidate includes a managed sign-in/TOTP portal at /admin-login, a fixed-route operation proxy and certificate management; release is gated pending backend and live authentication acceptance. Do not reproduce the legacy prototype auth design. Exclude nonpublic content from indexation but do not rely on robots.txt for security.

## 4. URL compatibility and migration map

| Existing URL | New route / handling |
| --- | --- |
| `/`, `/#home`, `/#about`, `/#services`, `/#projects`, `/#contact` | retain homepage and relevant anchor IDs (section index links) or intentionally preserve equivalent anchors |
| `/services` and the six former service detail URLs | temporary 307 redirects to `/#services` in the new app |
| `/services?type=webdevelopment`, `mobiledevelopment`, `cloudsolutions`, `aimachinelearning` | temporary redirects to the same homepage services section |
| `/services?type=cybersecurity`, `/services?type=dataanalytics` | new-app generic redirect only; legacy Vite retains the original content. Confirm approved equivalents before production cutover |
| `/projects`, `/#projects` | temporary redirect to `/#work` and preserved legacy anchor at the work section |
| `/careers` | temporary redirect to `/#hiring`; no extra marketing page |
| `/privacy-policy`, `/terms` | existing BeerMug Filling documents preserved, unchanged content and original links with scoped branding |
| `/legal/privacy` | factual website preview data-use notice; separate from app policies, noindex until final review |
| `/verify/:certId` | preserve path including existing QR links; verify compatibility against authorized test data |
| legacy admin/TFA/dashboard URLs | secure transition only after real server-side authentication and authorization are in place; never redirect to unprotected admin data |

Only publish permanent redirects after testing real existing links and analytics/search migration. Do not remove legacy assets or forms until compatibility has been checked.

## 5. Design and release quality

- Proposed visual direction: original modern editorial technology design; navy/cyan brand heritage, strong typography, thoughtful whitespace and restrained animations. Use real owned screenshots and approved brand assets. No copying competitor logos, compositions or marketing copy.
- Mobile-first layouts, accessible semantic headings/forms/navigation, keyboard and focus behavior, color contrast, reduced motion. Target WCAG 2.2 AA and verify, rather than claim compliance.
- SEO: meaningful server-rendered content, unique titles/descriptions and canonical URLs, Open Graph images, sitemap, correct 404/status behavior, organization and other accurate structured data, no placeholder verification metadata.
- Performance: optimize imagery/fonts, minimize third-party scripts and client JS. Good Core Web Vitals targets at the 75th percentile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Track field evidence after launch; use lab diagnostics for pre-release regression.
- CI gates: reproducible npm install, lint, strict typecheck, unit tests, integration tests with mocks/staging, build, Playwright browser smoke tests (mobile/tablet/desktop), accessible keyboard navigation, route metadata checks. Do not claim these checks pass until run.
- Staging before production; production release requires explicit approval, DNS/TLS/hosting verification, preserved route/data contracts, rollback by previous known-good revision, and post-release smoke tests.

The existing Firebase Hosting config serves a static Vite build. A dynamic Next.js application requires a compatible server runtime (Node/container or managed Next.js platform). A static-only export does not support all dynamic API/auth/verification behaviors. Hosting choice, backend access and cutover are implementation/release decisions, not changes authorized by this planning document.

Technical references: [Next.js App Router](https://nextjs.org/docs/app), [layouts and pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages), [route handlers](https://nextjs.org/docs/app/getting-started/route-handlers), [static export limitations](https://nextjs.org/docs/app/guides/static-exports), [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Core Web Vitals](https://web.dev/articles/vitals).

## 6. Implementation milestones

| Milestone | Scope | Exit condition |
| --- | --- | --- |
| M0 Research and plan | competitor research, README, sitemap, source architecture, continuity memory | docs reviewed and committed |
| M1 Foundation | isolated fresh app, Node and dependencies, design tokens, route foundations, CI | clean install/lint/typecheck/build, original design foundations, legacy app unchanged |
| M2 Core marketing | one homepage with anchor navigation, services, work, products, about/process and contact, responsive UI | real approved content, route smoke tests, original design, accessible mobile/desktop |
| M3 Conversion | homepage inquiry and hiring functionality, preserved legacy legal content, website preview disclosure; distinct insights only where approved | mock/staging validation and error states, privacy review, approved job/content data |
| M4 Secure operations | backend contract audit, secure admin/auth, certificate verification/issuance | server-side authorization, privacy and data integrity gates, compatible old QR links |
| M5 SEO/performance/release | redirects, sitemap, metadata, accessibility/performance verification, staging | launch checklist and owner-approved content, staging green, rollback ready |
| M6 Cutover | production release under explicit authorization | correct deployed revision, route/API smoke tests, monitoring and rollback verified |
