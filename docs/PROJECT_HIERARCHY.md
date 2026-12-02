# Website project hierarchy and architecture — rebuild v2

Status: **M1 foundation and M2.1 services implemented; remaining M2 routes and integrations are planned.**
Date: 2026-12-02 (IST)  
Branch: `development`  
Canonical public domain: https://devinnovations.co.in/

Current implementation: `/` with section anchors `#services`, `#work`, `#products`, `#process`, `#about` and `#contact`; also `/services`, its six approved detail routes, 404, robots and sitemap. Other routes and integrations below remain the target, not a list of already implemented routes.

## 1. Information architecture

The first launch should focus on a credible, navigable business site; do not launch unfinished pages merely to fill the sitemap.

```text
Dev Innovations Labs
├── Home                                  /
├── Services                              /services
│   ├── Web Development                   /services/web-development
│   ├── Mobile App Development            /services/mobile-app-development
│   ├── AI & Automation                   /services/ai-automation
│   ├── Product Engineering & UI/UX       /services/product-engineering
│   ├── Cloud & DevOps                    /services/cloud-devops
│   └── Web3 & Blockchain                 /services/web3-blockchain
│       (Data Analytics and Cybersecurity: publish only when scope/content confirmed)
├── Work                                  /projects
│   └── Case study                        /projects/[slug]
├── Products                              /products
│   └── Product detail                    /products/[slug]
├── Company                               /about
│   ├── About & values                    /about
│   ├── How we work                       /process
│   └── Careers                           /careers
│       └── Approved job detail           /careers/[slug]
├── Insights                              /insights
│   └── Article                           /insights/[slug]
├── Contact / Start a project             /contact
├── Legal
│   ├── Website privacy                   /legal/privacy
│   ├── Website terms                     /legal/terms
│   └── Existing app-specific legal       /privacy-policy, /terms
├── Certificate verification              /verify/[certId]
└── Admin (private, gated release)         /admin
    ├── Sign in                           /admin/login
    ├── Dashboard                         /admin
    ├── Inquiry management                /admin/inquiries
    ├── Applications                      /admin/applications
    └── Certificates                       /admin/certificates
```

Navigation: Services, Work, Products, Company, Insights, plus primary "Start a project" action. Careers lives under Company and in the footer. Exclude admin, unapproved/empty pages and individual verification codes from search-indexable navigation/sitemap. Start with a shallow mega menu or simple dropdown only as content grows.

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
10. Final consultation CTA, contact details and footer.

### Page templates

- Service: problem → offer → deliverables/use cases → technologies/process (only accurate claims) → relevant work → FAQs → CTA.
- Case study: context and goals → DIL role → solution → technology and decisions → testing/release → proven outcomes/screenshots → next action. Keep client permissions and outcome evidence.
- Product: purpose, audience, features, real screenshots, supported platforms, verified availability, product website, policy/support links.
- Career: title/location/engagement type, responsibilities, requirements, application disclosure and secure submission; omit empty/stale listings.
- Article: title, author/attribution, published/updated dates, reading content, related service or project and sharing metadata.

## 2. Proposed application architecture

Recommendation: Next.js App Router + compatible stable React and TypeScript in strict mode, Tailwind CSS and accessible reusable components. Keep the old site's brand assets where useful, create new design tokens/components rather than migrate its layout wholesale.

Why: public service and work pages benefit from framework-rendered static HTML and page-specific metadata; public verification and private admin may require dynamic server rendering and authenticated APIs. The App Router supports grouping pages without altering URLs. Avoid a client-only SPA for the new public content.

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
│       │   │   ├── (marketing)/
│       │   │   │   ├── layout.tsx      # shared header/footer
│       │   │   │   ├── page.tsx
│       │   │   │   ├── services/
│       │   │   │   │   ├── page.tsx
│       │   │   │   │   └── [slug]/page.tsx
│       │   │   │   ├── projects/
│       │   │   │   │   ├── page.tsx
│       │   │   │   │   └── [slug]/page.tsx
│       │   │   │   ├── products/
│       │   │   │   │   ├── page.tsx
│       │   │   │   │   └── [slug]/page.tsx
│       │   │   │   ├── about/page.tsx
│       │   │   │   ├── process/page.tsx
│       │   │   │   ├── careers/
│       │   │   │   │   ├── page.tsx
│       │   │   │   │   └── [slug]/page.tsx
│       │   │   │   ├── insights/
│       │   │   │   │   ├── page.tsx
│       │   │   │   │   └── [slug]/page.tsx
│       │   │   │   ├── contact/page.tsx
│       │   │   │   ├── legal/
│       │   │   │   │   ├── privacy/page.tsx
│       │   │   │   │   └── terms/page.tsx
│       │   │   │   ├── privacy-policy/page.tsx
│       │   │   │   └── terms/page.tsx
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
│       │   │       ├── applications/route.ts
│       │   │       ├── verify/[certId]/route.ts
│       │   │       └── admin/...        # only after security/API design
│       │   ├── components/
│       │   │   ├── ui/                # buttons, inputs, cards, dialog
│       │   │   ├── layout/            # header, navigation, footer
│       │   │   ├── sections/          # original hero, trust, CTA etc.
│       │   │   └── motion/            # small, lazy progressive effects
│       │   ├── features/
│       │   │   ├── services/
│       │   │   ├── projects/
│       │   │   ├── products/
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
    ├── statically rendered marketing/content pages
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
- Contact: validate server-side, protect against spam/abuse and duplicate submissions, return clear outcomes without exposing raw upstream errors. No silent fake submission success.
- Careers: validated type/size limits, private storage, scanning/retention policy and recruiter-only access for resumes; avoid logging candidate PII.
- Certificates: server-generated unique IDs and authenticated issuance, private artifact storage where appropriate, minimal public verification, no exposure of internal lists or applicant data. Do not migrate real records through fixtures.
- Admin dashboard is a separate milestone. Do not reproduce the legacy prototype auth design. Exclude nonpublic content from indexation but do not rely on robots.txt for security.

## 4. URL compatibility and migration map

| Existing URL | New route / handling |
| --- | --- |
| `/`, `/#home`, `/#about`, `/#services`, `/#projects`, `/#contact` | retain homepage and relevant anchor IDs (section index links) or intentionally preserve equivalent anchors |
| `/services` | service directory implemented |
| `/services?type=webdevelopment` | temporary 307 redirect to `/services/web-development` implemented |
| `/services?type=mobiledevelopment` | temporary 307 redirect to `/services/mobile-app-development` implemented |
| `/services?type=cloudsolutions` | temporary 307 redirect to `/services/cloud-devops` implemented |
| `/services?type=aimachinelearning` | temporary 307 redirect to `/services/ai-automation` implemented |
| `/services?type=cybersecurity`, `/services?type=dataanalytics` | root Vite service content preserved; matching v2 detail content not yet approved. Do not cut over until equivalent handling is validated |
| `/projects`, `/careers` | retain paths, extend with detail routes |
| `/privacy-policy`, `/terms` | preserve existing app-specific content/URL; separate website legal routes are proposed and require accurate reviewed copy |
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
| M2 Core marketing | home, navigation, services, work, products, about/process, responsive UI | real approved content, route smoke tests, original design, accessible mobile/desktop |
| M3 Conversion | contact, careers, legal, insights where approved | mock/staging validation and error states, privacy review, approved job/content data |
| M4 Secure operations | backend contract audit, secure admin/auth, certificate verification/issuance | server-side authorization, privacy and data integrity gates, compatible old QR links |
| M5 SEO/performance/release | redirects, sitemap, metadata, accessibility/performance verification, staging | launch checklist and owner-approved content, staging green, rollback ready |
| M6 Cutover | production release under explicit authorization | correct deployed revision, route/API smoke tests, monitoring and rollback verified |
