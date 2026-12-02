# Dev Innovations Labs — Project Memory

Last reviewed: 2026-12-02 (IST)
Scope: Company website and its related web workflows. This is a living engineering handoff, not a claim that every feature is production-ready.

## 1. Project identity and baseline

- Brand: **Dev Innovations Labs** (DIL).
- Website / canonical domain: https://devinnovations.co.in/
- Repository: https://github.com/sharan036/dev-innovations-labs-2026
- Purpose: present the company's web, mobile, cloud, AI and Web3/product-engineering capabilities; showcase projects; generate qualified inquiries; publish careers; support certificate issuance and verification.
- Default branch: `main`, reviewed at `e18619805c49b8274a8ab007de15b7b1da56a63a` (2026-01-08, "updated webpage").
- Newer work: `feature/services-page`, reviewed at `b00edd0bf10c71ad00bffa058b9a669d9bc099d3` (2026-05-30, "updated code"). It is six commits ahead of main and zero behind.
- Continued development branch: `development`, based on that newer feature tip so its existing work is preserved. Do not treat it as the deployed production branch.
- GitHub listed no open issues or pull requests during the review. The backlog below is a proposed engineering plan rather than an approved release schedule.
- Repository is public. Never record secrets, passwords, authentication tokens, applicant information, private customer records or operational credentials here.

## 2. Architecture and stack (development baseline)

The legacy root application is a Vite single-page application, not a Next.js application or a complete backend monorepo. The separate Next.js rebuild is documented in section 12.

| Area | Existing implementation |
| --- | --- |
| Frontend | React and React DOM ^18.3.1, TypeScript ^5.8.3, Vite ^7.3.1, React SWC plugin |
| UI | Tailwind CSS ^3.4.17, shadcn/ui and Radix primitives, Lucide icons, Sonner/toasts |
| Routing | React Router DOM ^6.30.1 (BrowserRouter) |
| State/data | React state/hooks, TanStack Query ^5.83.0 provider, Axios and fetch |
| Forms | Zod, React Hook Form dependency; contact form has explicit schema validation |
| Certificates | QRCode ^1.5.4, jsPDF ^4.2.0, HTML canvas |
| Hosting config | Firebase Hosting serves `dist` with SPA fallback to `index.html` |
| External services | Existing Google Cloud Run HTTP integrations for contact, hiring, authentication and certificates; backend implementation is not present in this repository |
| Package managers | `package-lock.json` and legacy `bun.lockb` coexist; use npm and the npm lockfile consistently until a migration is explicitly agreed |

Versions above are dependency ranges from the feature branch's package.json, not verified installed versions. The Vite upgrade from main's ^5.4.19 to ^7.3.1 needs a compatible Node runtime and a baseline install/build check.

## 3. Source map

| Path | Responsibility |
| --- | --- |
| `src/main.tsx`, `src/App.tsx` | Mount application, global providers and route definitions |
| `src/pages/Index.tsx` | Homepage composition |
| `src/components/layout/Header.tsx`, `Footer.tsx` | Shared navigation, brand, social links, WhatsApp links |
| `src/components/sections/` | Hero, Services, About, Projects, Testimonials, Contact, CTA; Team and Stats exist but are disabled on the homepage |
| `src/components/ui/` | Shared shadcn/Radix primitives, buttons and inputs |
| `src/pages/ServicePage.tsx` | Service details, query-string selector, sidebar and contact card |
| `src/pages/ProjectsPage.tsx` | Project showcase and external project links |
| `src/pages/Careers.tsx` | Static job listings and application form |
| `src/pages/PrivacyPolicy.tsx`, `Terms.tsx` | Existing legacy BeerMug Filling app legal pages |
| `src/pages/AdminLogin.tsx`, `AdminVerify.tsx`, `TFAScreen.tsx`, `SecureDashboard.tsx`, `src/components/ProtectedRoute.tsx` | Admin/auth and dashboard prototype; requires security review |
| `src/pages/CertificateGenerator.tsx`, `CertificateList.tsx`, `VerifyCertificate.tsx`, `PublicVerify.tsx`, `src/components/CertificateCanvas.jsx` | Certificate workflow, canvas/QR rendering and verification |
| `src/index.css`, `tailwind.config.ts` | Design tokens, typography, shared animations |
| `public/assets/`, `src/assets/templates/` | Existing brand, project, testimonial, service and certificate assets |
| `index.html`, `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest` | SEO, metadata, favicon/manifest and discovery |
| `vite.config.ts`, `firebase.json`, `.firebaserc` | Build and hosting configuration; verify the intended Firebase target before any deployment |

## 4. Functional inventory

### Homepage and public routes

- `/`: Header → Hero → Services → About → Projects → Testimonials → Contact → CTA → Footer.
- `/services?type=...`: six services (web development, mobile app development, cloud solutions, cybersecurity, data analytics and AI/ML); slugs are `webdevelopment`, `mobiledevelopment`, `cloudsolutions`, `cybersecurity`, `dataanalytics`, `aimachinelearning`.
- `/projects`: HeartFelt (digital keepsakes; React Native/Node/PostgreSQL), ROAC / Rise of All Carriers (marketplace; Next.js/Node/PostgreSQL/Stripe), Neuros (AI-focused web application), FitFathom (fitness PWA). Treat descriptions and client claims as existing site copy, subject to owner confirmation rather than independent verification.
- `/careers`: job cards and application modal using multipart form data (contact details, selected role, optional resume) to the existing hiring integration.
- `/privacy-policy`, `/terms`: legacy app-specific legal text; preserve old URLs while reviewing separate company website and product policy requirements.
- `/verify/:certId`: public certificate lookup and verification display.
- Catch-all: NotFound page.
- Contact: client validation (name, email, subject, message), anti-spam honeypot, loading/duplicate-submit guard, HTTP POST and success/error toast. Preserve functional inquiry flow and WhatsApp conversion links.
- Feature branch adds detail pages, clickable project links, service images, expanded careers application flow, sitemap and favicon/manifest assets.

### Internal workflows (not approved for release)

- Admin login/verification, two-factor setup and dashboard; routes include `/admin-login`, `/admin-verify`, `/setup-tfa`, `/secure-dashboard`.
- Certificate screens under `/dashboard/certificates`, `/dashboard/certificate-list`, `/dashboard/verify`.
- Generator accepts an image template, puts a verification QR onto a canvas and offers PNG/PDF downloads. The remote upload integration still uses a placeholder; end-to-end authenticated registration, storage and verification have not been demonstrated.
- Existing external API contracts must be checked against authorized backend documentation or a test environment; do not issue live mutations during casual frontend testing.

## 5. Design and content continuity

- Existing visual language: minimalist futuristic navy background and cyan accents, Space Grotesk for body/headings and JetBrains Mono for mono labels.
- CSS theme tokens define background, foreground, primary, secondary, card, border, muted, cyan and navy shades; use tokens/shared components before creating bespoke variants.
- Existing assets include company logo, hero portrait, project screenshots and service imagery. Reuse accurate brand assets; optimize large media without replacing it unnecessarily.
- Keep the site responsive, accessible, keyboard-operable and clear. Preserve contrast, support reduced-motion preferences and avoid decorative animation that harms usability.
- Maintain consistent "Dev Innovations Labs" branding; verify contact details, social URLs, projects, testimonials, roles, benefits and claims with owner-approved information (do not invent them).
- Existing product websites are independent projects; do not modify their code or legal policies as part of this repository unless specifically requested.

## 6. Development and verification workflow

On future tasks, read this file and applicable repository instructions, check git status and latest branch state, then inspect relevant source before editing.

```sh
git clone https://github.com/sharan036/dev-innovations-labs-2026.git
cd dev-innovations-labs-2026
git switch development
npm ci
npm run dev
# Vite dev server: port 8080
npm run lint
npx tsc --noEmit -p tsconfig.app.json
npm run build
npm run preview
```

- `npm run build` outputs `dist`; preview uses port 8080. A successful Vite build is not a substitute for explicit type-checking or runtime testing.
- Package scripts currently have no dedicated test command; no CI workflow or automated test suite was seen in the reviewed tree. Establish baseline checks before changing functionality and add regression coverage incrementally.
- Test public route deep links, services selector, mobile menu, contact/hiring validation/error/success (mock or staging API), legal links, keyboard navigation, responsive layout and build output.
- Do not send real inquiries, applicant submissions, certificate writes or security probes to production while testing.
- Test-only branches or preview environments should be used for sensitive changes. Keep changes reviewable; only merge/deploy after the agreed acceptance checks and explicit release approval.
- `firebase.json` includes SPA rewrites, security-related response headers and long-lived static asset caching. Verify project/target and cache invalidation before a release; never change production hosting or DNS as a side effect of source work.

## 7. Backlog / proposed sequence

### P0 — Before any deployment of the newer branch
1. Privately review the admin/auth implementation and current environment configuration. Move sensitive authentication entirely to an authorized server-side implementation, enforce permissions on API requests, secure the two-factor flow and session lifecycle, and rotate any exposed credentials. Do not publish further details or credential values in this public file.
2. Verify that the certificate listing, issue/upload, verification and hiring integrations handle permissions, validation, rate limits, error states and privacy correctly on the backend. The code alone does not establish that the remote services do so.
3. Run reproducible dependency install, lint, type-check, production build and smoke checks. Record results and resolve blockers before release.

### P1 — Core website quality
4. Refresh the README (currently a generic Lovable template); document actual local setup, build, verified environments and controlled deployment process.
5. Fix orphan/placeholder CTAs and anchors, including contact privacy link and footer items for disabled/missing sections; remove duplicate contact anchor IDs and ensure shared links work from subpages.
6. Complete the certificate generator's server-backed registration/storage flow and distinguish network failure from invalid certificate; verify unique IDs and public data minimization.
7. Review careers and contact behavior (server-side validation, upload constraints, spam protection, consent/privacy, error states and accessibility).
8. Retain legacy app legal paths while creating accurate company/site legal content if authorized. Verify SEO metadata, canonical URLs per page, sitemap, structured data, search-engine verification placeholders, link consistency and analytics/privacy disclosures.
9. Improve responsive layout, media compression/lazy loading, animation accessibility, page performance, UI consistency and component/data reuse; audit the duplicate service-page source and unused components before deleting anything.

### P2 — Future opportunities, not commitments
10. Owner-approved portfolio updates (including new in-house products), service content, lead conversion and company branding improvements.
11. Establish automated CI checks and browser smoke tests; add release logs and a repeatable preview/release checklist.

## 8. Guardrails for continuation

- Prefer `development` for ongoing work; create focused sub-branches from it for larger changes. Keep `main` and the original feature branch intact until review and approval.
- Preserve the canonical company domain, existing public URLs, live integrations and user/customer data unless a migration is explicitly planned.
- Do not assume the website's deployed revision from GitHub branch names. Confirm production hosting and backend separately when relevant.
- No secrets or real client/applicant/certificate data in source, public documentation, screenshots, or logs; keep private operational findings out of the public repo.
- Record every material architecture decision, relevant completed work, unresolved issue, verification evidence and next step below. Keep facts distinct from proposals.
- Update this memory as changes are implemented so future sessions can resume from the repository, not unreliable recollection.

## 9. Session / decision log

| Date (IST) | Decision / evidence | Next step |
| --- | --- | --- |
| 2026-12-02 | Reviewed main and feature/services-page snapshots, branch comparison, commit history and source; retained feature branch work as the development baseline. Added this memory only. No website/application code changes, deployment, live API calls or runtime tests performed. | Establish reproducible development build and resolve P0 security/readiness findings before release. |

## 10. From-scratch website rebuild (2026-12-02 IST)

The user requested competitor website research, a new README and a project hierarchy for a fresh rebuild. The original Vite implementation remains a compatibility reference; its files and config stay intact while we build a new isolated application.

- Documentation: [README.md](README.md), [docs/COMPETITOR_RESEARCH.md](docs/COMPETITOR_RESEARCH.md), [docs/PROJECT_HIERARCHY.md](docs/PROJECT_HIERARCHY.md).
- Benchmarks: Net Solutions, Code Brew Labs, GeekyAnts, Simform, Appinventiv, Netguru and thoughtbot. Reviewed public first-party pages for positioning, services, evidence, engagement and navigation; did not measure traffic, rankings, conversion or visual performance.
- Recommended identity: digital product engineering with original brand presentation, dedicated services, authentic case studies, first-party products, process, contact, careers and approved insights. The proposed hierarchy deliberately preserves legacy URLs and product legal/verification compatibility.
- **Architecture decision (at the planning milestone):** Next.js App Router, compatible React/strict TS, Tailwind, typed content, server-only integrations, separate public and private areas and test/CI gates. Place new app in `apps/web/` so the old root Vite project is not destroyed. Hosting/runtime decision is deferred until assessed; Firebase Hosting/DNS remain unchanged.
- P0 security findings in section 7 still stand. Do not carry forward the legacy admin/auth mechanism or expose operational records. Any existing data-store/backend migrations require a separate authorized plan.
- Completed M0 planning and docs only. Next milestone M1 is fresh app scaffolding, original design system, CI and reproducible build. No runtime tests, external API mutations, production changes or deployment have been performed for this documentation milestone.

## 11. ECC skill catalog review (2026-12-02 IST)

The user supplied the official ECC skills catalog for the DIL rebuild. Reviewed the upstream directory and selected skill descriptions at revision `4adeee6732a12d1540f49a4d50a38ce8c97f9a53`; recorded the recommended 12 foundation, 8 task-specific feature and 6 QA/release skills plus optional candidates in [docs/REQUIRED_SKILLS.md](docs/REQUIRED_SKILLS.md). Checked for same-named directories in ECC's Codex mirror; canonical-only candidates require full compatibility and dependency review. Selection is complete; no installation, activation, script execution, source-code changes or deployment occurred. Keep the scope lean and use only relevant, reviewed skills during each milestone. At that catalog-review milestone M1 was next; section 12 records the subsequent implementation.

## 12. Landing page implementation and foundation (2026-12-02 IST)

- User approved the 12 foundation skills and supplied the original transparent logo. Reviewed full ECC sources at the pinned revision; adopted 12 project-local, instructions-only playbooks in `.agents/skills/` (five Codex-mirror-derived, seven canonical-derived), with attribution/license and `AGENTS.md`. No global skill installation, third-party script execution, MCP configuration or hooks.
- Fresh independent app in `apps/web/`: Next.js 16.4.6 App Router, React 19, strict TypeScript 5.9, Tailwind CSS 4, pinned dependencies and npm lockfile. See [ADR 0001](docs/adr/0001-isolate-nextjs-rebuild.md). No changes to the original Vite source or Firebase configuration.
- Home: actual supplied logo, cyan/near-black/off-white brand palette, local variable fonts, original engineering illustration, accessible desktop/mobile navigation, services, real project imagery from the legacy site (HeartFelt, ROAC, Neuros), Purrcels spotlight (illustrative artwork), process, values, contact and footer. See [design direction](apps/web/DESIGN.md) and design tokens. Portfolio descriptions, capability scope and contact endpoints should be confirmed by the owner before release.
- Contact uses legacy public email and WhatsApp links; does not submit any real data or claim a backend. SEO metadata, canonical URL, organization JSON-LD, sitemap, robots and security headers are implemented. Preview indexing is disabled until an approved release. No production hosting or deployment was changed.
- Verification: Node 24.22.3, npm install, eslint, TypeScript, five content unit tests (100% coverage of the tested content module only), production build, rendered desktop preview. Six Playwright smoke cases cover desktop/tablet/mobile navigation, content, assets, links, overflow and errors; configured a scoped non-deploying GitHub Actions workflow. See verification status below. The desktop cloud-browser dev overlay reported a hydration warning for a style injected by the browser extension, not application code.
- Remaining: build detailed service/case study/product pages and other planned public routes, confirm content and contact channels, integrate validated staging-only inquiry workflows, audit accessibility/performance/security, preserve legal/certificate route compatibility and privately review existing backend/auth before any migration/release.
- Final verification: all five content unit tests and all six production-build Chromium smoke tests passed (1440×900, 768×1024, 390×844), including mobile menu open/close/Escape focus, section navigation, CTA links, image decoding, metadata and no horizontal overflow or page errors. Visually reviewed the desktop, tablet and mobile renders. The preinstalled Chromium launcher lacked its binary and the Playwright CDN was unavailable; an isolated npm-distributed test Chromium enabled the local smoke run without adding a project dependency. GitHub Actions is configured but its remote execution has not yet been verified. Full WCAG, performance, live link and backend audits remain release work.

## 13. Immersive landing redesign (2026-12-02 IST)

- User requested the visual direction of ThreeUI Saltmere. Inspected the public rendering and identified full-bleed atmosphere, particle sculpture, glass controls and dark editorial sections. Saltmere is Pro-only: built our own visual scene and implementation; did not access or use gated source, images, copy or models.
- Restyled the whole new landing page to a cyan/near-black cinematic presentation. Preserved supplied logo, heading, six services, three existing portfolio projects, Purrcels, steps, about, contact links, SEO metadata and legacy app.
- Added original deterministic SVG artwork with a reproducible generator and a client-only, progressively enhanced Three.js scene; user-controlled rotation and pause, reduced-motion/no-WebGL fallback, limited pixel ratio and frame rate, resource disposal/context-loss behavior. See `apps/web/DESIGN.md`.
- No hosting changes or production release. Detailed marketing pages and full performance/accessibility/security and backend audits are still outstanding.
- Verification: `npm ci`, lint, strict TypeScript, 5/5 unit tests and production build passed. All 8/8 production-build Playwright tests passed on Chromium with software WebGL explicitly required, including reduced-motion fallback, real 3D canvas and rotation/pause interactions, preserved navigation/content/links/assets, no page errors or horizontal overflow at 1440×900, 768×1024 and 390×844. Desktop, tablet and mobile screenshots were visually reviewed. Managed cloud browser lacked WebGL and correctly displayed the fallback; physical-device GPU/performance and WCAG audits remain release work. See [ADR 0002](docs/adr/0002-progressive-particle-hero.md).

## 14. Portfolio refresh and development startup (2026-12-02 IST)

- Owner requested removal of Neuros from the new landing and supplied DIL Agent (`https://agent.devinnovations.co.in/`), LeadOps (`https://sharan036.github.io/LeadOps/`) and ChatBridge (Chrome Web Store listing ID `gjplnkmabalogapddcpmpmncmidkmdkl`) destinations. Retained HeartFelt and TheROAC and the separate Purrcels product spotlight. Removed only the obsolete new-app Neuros card and image; legacy app preserved.
- Reviewed public, non-fork repositories in [sharan036's GitHub profile](https://github.com/sharan036) and its [featured projects](https://github.com/sharan036/sharan036/blob/main/README.md). Selected LeadOps (lead follow-up), ChatBridge (AI conversation handoff), and [MODRAN / SoulBound Flare](https://github.com/sharan036/soulbound-flare) (Web3 research prototype with simulated scoring). These are selected projects, not claims of commercial deployment or verified business outcomes. Excluded learning/demo repositories, uncertain provenance, duplicates and private projects. The owner-provided Agent, LeadOps and store destinations could not be independently retrieved by public web lookup; only their supplied links and the GitHub-documented descriptions are presented, with original labeled concept illustrations rather than screenshots. No product services or other repositories were changed.
- The earlier Mac report of Next.js failing to resolve `three` was not reproduced here. The manifest and lock already pin Three.js 0.187.0. Introduced a dev-only preflight that verifies the exact installed version and import, invalidates generated development cache on dependency/environment changes, preserves production build output, and refuses to remove a potentially active server lock. A stopped server's stale PID lock can be cleared safely. Manual recovery: stop Next, then `npm ci` and `npm run dev:clean` in `apps/web/`. The root Vite app remains unchanged.

- Owner requested updated images for HeartFelt and TheROAC. Captured actual rendered public homepages on 2026-12-02 IST, checked the visible layouts, and replaced the old new-app PNGs with the resulting lightweight local JPEGs. Updated TheROAC's name and description to match its current Rise of All Careers jobs, internships, learning and application-tracking platform. Added `npm run refresh:portfolio` for future captures with Playwright after verifying page headings. No runtime third-party screenshot API, iframe, logged-in data or production changes.
- Verification: reproducible offline `npm ci`, ESLint, strict TypeScript, 10/10 unit tests and production build passed; 8/8 production Playwright tests passed across desktop/tablet/mobile, including exact project links, decoded images, no overflow and real WebGL rendering. Visually reviewed the desktop portfolio cards and both original live captures. One additional dev-server WebGL smoke test passed after clearing a locally stale cache lock (an isolated test-process namespace had reused its PID); no unresolved Three.js or shader import/compile errors were observed. The Mac issue was not reproduced on the user's hardware. The standalone screenshot command passes syntax/lint checks; the actual new images were captured via the live browser and reviewed; rerunning the script against external sites requires a network-enabled local machine. No production release.


## 15. Daylight edition and chapter-based landing (2026-12-02 IST)

- Owner requested light mode alongside dark, then supplied the ThreeUI Kage reference. Reviewed the public catalog and full-page preview for cinematic scale, restrained navigation, numbered chapter links and oversized typography. Built an original digital atrium and DEV LABS. hero, compact service index and chapter labels; kept logo, the six selected projects, genuine screenshots, Purrcels, contact links, metadata, and responsive behavior. No third-party template code, copy, models, imagery or package was imported.
- Added dark/light semantic tokens, 44px header preference toggle, default OS preference, pre-paint initialization, saved browser selection, cross-tab synchronization and no-storage fallback. The WebGL particle palette, blending, pedestal and dust colors update in place, and reduced-motion/no-WebGL SVG fallback adapts to daylight without transforming project screenshots or the logo. See [ADR 0003](docs/adr/0003-local-appearance.md).
- The root legacy Vite app, other project repositories, hosting and production deployment remain unchanged.
- Verification: reproducible offline npm ci, ESLint, strict TypeScript, all 14 unit tests and production build passed. All 13 production-build Chromium browser cases passed across desktop/tablet/mobile (11 in the initial parallel run, two screenshot-heavy desktop cases passed on a serial rerun after increasing their test-specific timeout). Tested both palettes, no broken assets or horizontal overflow, chapter and mobile navigation, OS preference changes, keyboard use, refresh persistence, tab synchronization, storage denied, reduced motion and actual software WebGL palette changes while paused. Visually inspected desktop/mobile and representative tablet/portfolio renders. Physical Mac/GPU, Safari and full WCAG/performance audits remain unverified. No deployment.

## 16. Exact Kage reference integration (2026-12-02 IST)

- Owner supplied the official KageLandingPage integration prompt with source revision c8e06b90397a, eight source hashes, 14 asset hashes and explicit Onest typography/vermilion controls. Retrieved the official public registry JSON, verified the five embedded source files, obtained every exact HTML/runtime/font/image file from ThreeUI's MIT-licensed Community npm package 1.2.0 and verified all 22 registrations. The live canonical HTML/font URLs did not yield the required bytes; the npm package did.
- Added the authored component at `/kage` for exact comparison; the DIL homepage and two themes remain unchanged. The published compiled component and style import are used as requested; its Kage-specific props/recipe match the registered source. The registered source manifest is saved, and the app automatically verifies and copies all 17 local runtime files and notices from the pinned package at install, dev, and build. No approximation, external docs iframe, or third-party runtime network dependency.
- Scoped same-origin frame permission and restrictive CSP to the canonical HTML only; retained DENY on other pages and excluded the comparison page/document from indexing. See [ADR 0004](docs/adr/0004-kage-source-preview.md). No production release or changes to the root legacy site.
- Validation: offline clean npm ci with package postinstall integrity checks, ESLint, strict TS, 17/17 unit tests, production build and production-dependency npm audit (zero reported vulnerabilities) passed. Both targeted Kage Chromium browser cases passed in their final configurations, including the exact served canonical HTML hash, frame security headers, configured typography and color, actual software WebGL, five authored chapter sections, desktop scrolling, mobile menu/Escape and chapter navigation. Both existing 390x844 dark and light homepage regression cases passed. Initial iframe readiness failure was resolved by mounting the official component client-side after hydration; an incorrect test count included the colophon and was corrected to count the five section elements. Visual inspection of rendered desktop/mobile captures confirmed the original temple scene. Browser warns about the vendor iframe's same-origin/script sandbox combination, which is required for its typography controls; rely on trusted hash-pinned local source and the scoped CSP, not sandbox isolation. Physical Mac/Safari and full performance/accessibility audits remain unverified. No deployment.
