# Dev Innovations Labs — Project Memory

Last reviewed: 2026-12-04 (IST)
Current audit: [PROJECT_AUDIT.md](docs/PROJECT_AUDIT.md) — last recorded 77.5/100; see current evidence before repeating earlier checks.
Scope: Company website and its related web workflows. This is a living engineering handoff, not a claim that every feature is production-ready.

## Editorial motion review — 2026-12-12 IST

Owner supplied MotionSites Lending AI Agents as inspiration for the existing homepage. Topic branch `design/editorial-motion-refresh` retains all eight sections, original 3D interaction, both themes, SEO, AdSense and AdMob configuration. Added original halftone artwork, scoped typography/card/form spacing, finite entrances and one-shot observer with reduced-motion fallback. Public reference description was accessible, not full motion preview/source. No external assets or new dependencies; no production deployment. Build/browser and performance acceptance pending; see apps/web/DESIGN.md.

## Editorial interactions extension — 2026-12-12 IST

Owner returned to `design/editorial-motion-refresh` (PR #34) and requested remaining section animations, real sliders and animated cursor. The same branch now has responsive service and portfolio scroll-snap sliders with real page controls, native swipe and keyboard navigation; service inquiry anchors; one-shot section/form-heading/footer effects and a decorative native-cursor halo. Original hero, both themes, all routes/forms and advertising metadata preserved. Slider helper 4/4 tests and isolated strict TypeScript passed on hash-matched files; isolated Chromium responsive fixture passed 1440/768/390px. Full app build and browser suite pending (clone DNS unavailable). No production changes. See apps/web/DESIGN.md.

## Process-only slide correction — 2026-12-12 IST

Owner requested rollback of Services and Portfolio sliders on `design/editorial-motion-refresh` (PR #34), retaining the original grids and making only the How we work timeline slide. Restored both grids from the pre-carousel commit; removed retired slider implementation and tests. Added four-step selectable timeline with native detail slides, previous/next, swipe and keyboard navigation. Cursor and remaining section effects preserved. Updated regression coverage; full integrated verification pending (git ls-remote DNS failure). No deployment or main changes.

## Process autoplay and footer polish — 2026-12-12 IST

Owner requested no visible process numbers, auto-next and improved animated footer with social icons. Same editorial PR #34 now uses icon-based steps and six-second viewport-aware autoplay with manual pause/play and reduced-motion protection; Services/Portfolio grids and cursor retained. Footer CTA, grouped links and inline social marks preserve actual URLs and legal/certificate routes. New regression cases added; integrated browser/build acceptance pending. No production changes.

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

### Pre-publication positive messaging refresh (2026-12-03 IST)

- Owner requested positive-only landing-page marketing copy, referencing the existing website at https://devinnovations.co.in/. Reviewed the legacy hero/about positioning and current landing content; adopted “Building a brighter digital future.” as the new hero promise, emphasizing innovation, business growth, collaboration and dependable technology delivery.
- Updated service descriptions, work/product introductions, delivery process, about values, hiring invitation, contact, footer and SEO metadata. Preserved all existing design, anchors, assets, project destinations, actual capability scope, form behavior, privacy/legal notices and security boundaries; clarified portfolio concept illustrations and hiring availability without negative promotional phrasing.
- Verification: Node 22, `npm ci`, lint, strict TypeScript, 41/41 unit tests, production build, npm production dependency audit (zero reported vulnerabilities), and 44/44 Playwright tests passed. Reviewed dark desktop/tablet/mobile hero and full desktop/mobile renders; light-mode browser tests also passed. Live production remains unchanged pending the owner’s review and approved release.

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

## 15. Restored landing and light appearance only (2026-12-02 IST)

- At the owner's request, restored the full repository tree of `d9496bd49559962a6ffeb348056110f906c06511` with non-destructive rollback commit `85c46a74fcd7641d36cb989e7d38d48f0b7fc4f1`. The owner then requested light mode only. The restored original dark page remains the default; no Kage redesign or assets were carried forward.
- Added an accessible sun/moon header control, local preference persistence and a scoped daylight color palette across the original landing, including the same static scene artwork and live 3D materials. Theme changes retain the canvas and motion state. No new dependencies, artwork, portfolio content, typography, page/section layouts, legacy code or hosting changes. See [ADR 0003](docs/adr/0003-local-appearance.md).
- Verification: clean offline install, Next route-type regeneration (stale generated route declarations from the rollback were cleared), ESLint, TypeScript, 14/14 unit tests and production build passed. All 13/13 production-build Chromium browser tests passed with software WebGL required: both palettes at 1440×900, 768×1024 and 390×844; original section and portfolio geometry; image decoding; keyboard/mobile navigation; persistence and cross-tab synchronization; storage-denied fallback; actual WebGL palette updates with motion paused. Visually reviewed dark desktop, light desktop/full landing and light mobile. Physical-device and other-browser checks remain release work. No production release.

## 16. Kage-inspired header motion only (2026-12-02 IST)

- Owner requested Kage's header animation on the restored DIL homepage, not the temple landing page. Reviewed the previously retrieved official registered Kage HTML from the earlier comparison, verified against SHA-256 `c8e06b90397ac246baf0ab6f32f5f6b570acc6fe03c7009f711b579fb72d9f49` (the live documentation URL was unavailable through public lookup). Implemented an original DIL adaptation of the rolling-label, frosted scroll bar, direction-aware hide/reveal, active section, and directional mobile-menu behaviors.
- Kept English link labels, DIL logo, typography, dark/light palettes, header dimensions and existing responsive menu layout. Collapsed links are inert, focus and reduced-motion preferences prevent inaccessible hiding, the mobile menu stays available during scrolling, and anchor padding protects section headings. No Kage source, assets or dependency, new page, changes to body sections, 3D scene, theme preference, legacy code or hosting.
- Verification: offline `npm ci`, lint, TypeScript, 14/14 unit tests and production build passed. All 17/17 Chromium production browser tests passed with software WebGL required (four new motion/keyboard/mobile/reduced-motion cases, 13 existing landing/theme cases). Visually reviewed the scrolled dark/light header and open mobile menu; confirmed no horizontal overflow at the 901px desktop breakpoint and that resizing closes the menu. Physical Mac and other-browser verification remain release work. No production release.

## 17. SoulBound Flare destination (2026-12-02 IST)

- Owner supplied `https://soulbound-flare.vercel.app/` for SoulBound Flare. Updated the existing MODRAN card's image and action to the supplied web-app link, changing its destination from GitHub to website so the CTA reads “Visit project”. Retained the display name, prototype description, conceptual artwork and all other navigation/projects. The destination may not be independently verified through public web lookup; the supplied URL is used as requested, without claiming product uptime or changing its deployment.
- Verification: offline install, lint, TypeScript, 14/14 unit tests, production build and all three targeted responsive landing smoke tests passed, confirming both card links use the supplied URL and all existing portfolio cards remain present.

## 18. Header hide timing adjustment (2026-12-02 IST)

- Owner requested an earlier header-hide check/fix. Interpreted this as hiding sooner during deliberate downward scrolling: changed only the scroll threshold from 80% of the viewport (720px at 900px high) to a consistent 120px across viewports. It remains visible near the top, returns on upward scroll, ignores sub-8px jitter, stays available for keyboard focus or an open mobile menu, and does not auto-hide for reduced-motion users. The existing Kage-inspired transitions, active-section indicator, themes, content and 3D scene are unchanged.
- Verification: tests-first reproduction confirmed the old header did not hide at 160px. Lint, TypeScript, 14/14 unit tests and production build passed. The full 20-case Chromium production suite with software WebGL required passed 19 cases; the desktop earlier-hide animation bounding-box check timed out under concurrent software rendering even though the hidden state was set. Paused continuous scene animation in the new timing tests (existing separate WebGL case exercises live rendering); all three earlier-hide tests then passed at 1440px, 768px and 390px. Lint and typecheck passed after the test-only adjustment. All 20 scenarios covered successfully across the two runs, not a single uninterrupted 20/20 run. No physical Mac or production deployment.

## 19. M2.1 — Services directory and capability detail routes (2026-12-02 IST; historical, superseded by section 20)

- Owner requested the next pending roadmap task after the landing/header work. Completed the first focused M2 slice: `/services` and six statically prerendered details (`web-development`, `mobile-app-development`, `ai-automation`, `product-engineering`, `cloud-devops`, `web3-blockchain`). Typed slugs tie the existing homepage cards, detail data, route generation, navigation and sitemap together. Each page has an original branded hero, scope, use cases, shared delivery approach, relevant existing portfolio/product references where known, FAQs, contact and cross-capability links. No invented metrics, outcomes, new service categories, new packages, third-party assets or backend changes. Scope copy is proposed marketing content for owner review before release.
- Shared header/footer/contact code preserves home anchor navigation, the existing 120px hide animation, both themes, real email/WhatsApp CTAs and existing 3D scene. Homepage change is limited to discoverable linked service titles/cards and directory entry. Detail routes get unique canonical/social metadata; unrecognized slugs return 404; preview stays noindex. Four approved legacy query aliases receive temporary 307 redirects. Cybersecurity and data analytics legacy content is untouched in the Vite app but does not yet have approved v2 equivalents; resolve those migration paths before cutover. See [ADR 0004](docs/adr/0004-static-capability-routes.md).
- Verification: offline `npm ci`, ESLint, strict TypeScript, 18/18 unit tests (including service content/alias/navigation and contrast checks on new panels), static production build, all 26/26 Chromium browser tests on final code (including six service tests, all six static routes, 404, four redirects, mobile/desktop/tablet, responsive overflow, theme persistence and FAQ), plus 4/4 explicit single-worker software WebGL and header-timing tests. Earlier concurrent software-rendering run exposed timing/style recalculation timeouts and a test-label capitalization mismatch; corrected test selector and bounded timing wait, reviewed the mobile diagram spacing, and passed the final full suite plus dedicated WebGL retest. Visually reviewed dark/light directory, light desktop product-engineering detail, and mobile directory/detail. A local indexing-enabled build listed exactly eight approved URLs; restored and verified the noindex/empty-sitemap preview build. No physical Mac or other-browser test, no staging or production deployment.
- Previous proposed next steps (work/product directories and about/process pages) were canceled by the owner; see section 20.

## 20. M2 — Single-page marketing architecture (2026-12-02 IST)

- Owner explicitly rejected duplicate standalone marketing pages because the landing already includes the services section. Removed the seven service pages and their page-specific code while preserving the exact pre-service homepage source from `90a72ea109138b7a8d01a8a266af23396cfffa74`, including both themes, the 120px header hide fix and SoulBound Flare destination. No new packages, assets, legacy changes or deployments.
- Former service URLs temporarily redirect to `/#services` and unknown detail paths remain 404. The homepage is the only marketing route. Updated README, project hierarchy, design contract, AGENTS.md and [ADR 0005](docs/adr/0005-single-page-marketing.md) to prevent duplicate service, work, product, about, process and contact pages.
- M2 marketing implementation is complete; approved copy and legacy compatibility checks remain release work. Next: approved distinct inquiry functionality inside the existing contact section and required functional/legal routes, not duplicate marketing pages. Separate routes need owner approval.
- Verification: initial offline install could not use the cleared npm cache; clean online `npm ci` then succeeded with the unchanged lockfile. Route type generation, ESLint, strict TypeScript, 14/14 unit tests and production build passed. The build lists only the homepage, 404, robots and sitemap. All 22/22 production Playwright checks passed using an alternate Chromium executable (the default Playwright download returned 403), including two new HTTP regression cases for service aliases, unknown slugs, homepage anchors/cards and the noindex preview sitemap. The explicit software-WebGL smoke retest also passed. Confirmed that all app source, public assets, design tokens, manifest and lockfile exactly match the pre-service revision. Physical Mac, other browsers and staging remain unverified.

## 21. M3.1 — Homepage hiring and inquiries (2026-12-02 IST)

- Owner requested hiring and contact/inquiry functionality in the single landing page and reuse of existing hiring sheet data. Added `#hiring` (header/footer link; legacy `/careers` redirects to it) and enhanced `#contact` with accessible responsive forms in both themes; preserved existing homepage sections, 3D hero, 120px header hide, project data, email/WhatsApp alternatives, legacy app and production. No new dependencies.
- Reviewed legacy `src/pages/Careers.tsx` and `src/components/sections/Contact.tsx`. Retained ten exact role IDs, titles and location metadata as career interests (current vacancies/benefits are not asserted); retained JSON `/contactus` and multipart `/hiring` contract and existing Cloud Run destination. Added server-only `/api/contact` and `/api/hiring` adapters, origin/size/field validation, required consent, honeypot, optional PDF-only résumé (2 MiB, extension/MIME/signature checks), per-instance request cap and timed forwarding. No raw upstream errors, automatic retry, mock-success implementation, new database, direct sheet credentials, new sheet/tab or actual spreadsheet writes. The actual Google Sheet/tab mapping is private to the existing backend and unavailable here. If contact and hiring are to share a tab, confirm that routing and schema in the backend; do not guess or change the legacy data shape.
- Default `DIL_SUBMISSIONS_ENABLED=false`; live forwarding requires backend confirmation, sheet RAW write handling, privacy/retention, résumé scanning/storage/access controls, distributed abuse protection and approved staging. Success reflects the existing backend's HTTP acknowledgement only. Preview tests use mocks and refuse live forwarding; email/WhatsApp alternatives remain available. See [ADR 0006](docs/adr/0006-homepage-submissions.md).
- Verification: clean offline `npm ci`, lint, strict TypeScript, 22/22 unit tests (mocked actual server handler, payload contracts, invalid/oversized fields/files, origin, disabled mode, quota and upstream errors; server submission module 99.38% line coverage), static homepage/production build passed. Initial Chromium run 28/29 exposed Next's loopback origin normalization; corrected destination-host check. Final full regression run passed 29/29, then rebuilt and passed all seven new targeted checks after adding native POST fallback to prevent PII in a GET URL. Reviewed desktop/mobile dark/light layouts, responsive navigation at 901px and three standard viewports, mock success/error and field preservation. Actual sheet append, live backend controls, physical Mac and other browsers remain unverified. No production release.
- Next: confirm existing backend repository/config and sheet/tab mapping, verify controlled staging submissions before activating live forwarding; review required legal/privacy and certificate compatibility. Do not create duplicate careers/contact pages.

## 22. M3.2 — Preserve legal content and legacy work links (2026-12-02 IST)

- Owner asked to complete pending content after the old backend link audit. Checked remote main and feature branch history (seven historical commits) and accessible GitHub code search: same Cloud Run contact/hiring service; backend source and sheet/tab mapping unavailable. No live probes or spreadsheet writes. Retain the forwarding gate.
- Restored `/privacy-policy` and `/terms` with the exact legacy BeerMug Filling app document text, date (privacy 2024-02-06), support contact and original external links/attribution. Explicitly scoped these to the app instead of purporting to cover website or Purrcels data. Implemented distinct noindex `/legal/privacy` factual preview data-use notice linked from both forms in new tabs (keeps entered information) and the footer; final formal website policy, privacy/retention/access and backend review remain outstanding. All three use existing brand typography/colors and a simple responsive legal document chrome with theme toggle and return-home link.
- Restored legacy `/projects` temporary redirect to `/#work` and `/#projects` target. Existing landing sections, service cards, files/assets, 3D renderer and header behavior retained. The index-enabled sitemap includes only the homepage and the two existing app policy documents; the draft notice remains excluded. Default preview noindex and submission gate remain unchanged. No legal promises beyond the preserved historical wording; no new packages or duplicates of marketing pages. See ADR 0007.
- Verification: tests-first reproduction confirmed legacy privacy/project URLs returned 404. Normalized rendered app-policy text and ordered link list match the old source exactly. Clean offline npm install, lint, strict TypeScript, 22/22 unit tests, production build and 34/34 Chromium regression checks passed, including five legal/anchor/data-use tests. Tested dark/light desktop and mobile legal layouts, canonical/noindex metadata, new-tab link with retained form input, and project redirect; visually reviewed dark desktop/mobile data-use notice. Actual backend/sheet processing, formal legal review, physical Mac and production/staging acceptance remain outstanding. No deployment.
- Next: backend sheet configuration and privacy review to enable contact/hiring; distinct certificate verification and secure admin milestone only with approved, verified contracts; confirm remaining legacy capability scope (data analytics/cybersecurity) before release rather than publishing unconfirmed services.

## 23. M3.3 — Submission integration test and privacy release review (2026-12-02 IST)

- Preserved both original Cloud Run destinations, payload contracts and the requirement to reuse the existing hiring sheet/tab. Backend source/config, exact tab and column mapping, Google Sheets access and staging destination remain unavailable; no live probe or write, notification, migration, new tab, new dependency or deployment.
- Fixed a privacy gap: both forms are initially disabled in server HTML, and only enable after a no-store runtime forwarding-status check succeeds. Disabled flag, failed/non-2xx status or no JavaScript leaves all personal-data fields and submission buttons disabled, with email alternative and privacy notice accessible. POST routes independently enforce the same flag. The status endpoint is not a backend health check.
- Added browser-to-production-adapter contract test with synthetic data and injected mock legacy endpoint: exact JSON/multipart fields, original role mapping, phone with +91, harmless formula-like text and PDF bytes, sanitized failure/explicit retry and acknowledgement. Mock test proves the adapter, not Google spreadsheet cell semantics or durable writes.
- Updated website-only preview data-use notice with consent-recording, backend logs and résumé processing limitations and the existing privacy contact for access/correction/deletion/withdrawal/grievance requests. Kept legacy app documents unchanged. Documented data inventory, staging acceptance, RAW cell handling, least privilege, retention/consent/abuse controls and DPDP phased-readiness guidance in [submission privacy review](docs/SUBMISSION_PRIVACY_REVIEW.md); updated README and ADR 0006. Live forwarding remains disabled, final legal approval not asserted.
- Verification: clean npm install, lint, strict TypeScript, 22/22 unit tests (submission adapter 99.38% line coverage), production build and 38/38 Playwright production-build Chromium tests passed (software WebGL available). New tests cover real adapter with mock upstream, disabled preview, failed availability and JavaScript-off; existing contact/hiring, privacy links, header, both themes and responsive checks passed. Reviewed mobile light contact screenshot and confirmed paused message and disabled inputs. Actual spreadsheet readback and physical Mac/staging acceptance remain outstanding.
- Release gate: confirm private Sheet/tab/header mapping and backend safe write mode, dedicated authorized staging destination, access and file lifecycle, accurate notice/consent/retention/rights, backend abuse/deduplication and successful synthetic staging readback/cleanup before enabling submissions. See the full review.

## 24. Owner-authorized live legacy integration smoke test (2026-12-02 IST)

- Owner requested actual test submissions and confirmed sending both marked synthetic records; they will inspect the existing Google Sheet. Direct Cloud Run connection from the development environment timed out before any POST; used the currently deployed legacy website forms instead. The rebuilt Next.js preview flag remains off, and no production deployment/configuration change was made.
- Contact marker `DIL-SHEET-20261202-7146-C` (`DIL QA Contact 7146`): the legacy form reset after sending; source confirms reset occurs only after the Axios POST resolves. Backend acknowledgement inferred from that behavior, but row readback pending owner verification.
- Hiring marker `DIL-SHEET-20261202-7146-H` (`DIL QA Hiring 7146`): the legacy application returned `Internal Server Error`. No résumé, no actual applicant data, no retry or cleanup. Check both rows before attempting another write; root-cause investigation requires authorized backend source/config/logs.
- Recorded limited live smoke-test outcomes in [submission privacy review](docs/SUBMISSION_PRIVACY_REVIEW.md). No live-readback success or final privacy approval is claimed. All existing gates remain.


## 25. Owner-confirmed contact Sheet readback (2026-12-02 IST)

- Owner supplied the synthetic contact row with matching name `DIL QA Contact 7146`, synthetic email, message marker `DIL-SHEET-20261202-7146-C` and stored UTC timestamp `2026-12-02T16:06:20.211Z`. This confirms the existing legacy contact backend wrote the test record to the Google Sheet.
- Submitted subject was not visible in the supplied row: confirm the header/column mapping instead of inferring lost data. Exact tab, permissions, duplicate detection and literal cell storage remain unverified.
- Hiring marker `DIL-SHEET-20261202-7146-H` readback is not yet confirmed after the prior Internal Server Error. No retry or new write; wait for owner to confirm row presence and obtain redacted Cloud Run failure details if needed.
- Updated the [submission privacy review](docs/SUBMISSION_PRIVACY_REVIEW.md) with the owner's evidence. Existing contact live storage verified, rebuilt Next.js staging and all privacy release gates pending. Live forwarding remains disabled.

## 26. Backend source review and offline integration fix (2026-12-02 IST)

- Owner supplied the existing backend source. Confirmed that both submission routes use the configured spreadsheet and literal RAW cell writes, with the established distinct contact and hiring destination tabs. The omitted contact subject is explained by the legacy backend's four-column mapping. Exact private deployment settings, permissions, headers and real backend revision remain unverified.
- Reproduced a multipart parsing failure locally when the Firebase-style request body has already been read. A separate backend review branch, based on the owner's latest source revision, implements buffered multipart handling and the proposed subject mapping without moving existing columns, confirms single-row acknowledgement, and separates notification failure from write success. Tested 14/14 local mocked cases on Node 22; no live rows, notifications or deployment. Existing unrelated backend functionality was preserved for a separate review.
- New backend code is not deployed. Verify the proposed subject column with the owner, runtime credential access, staging write/readback, retention/consent and secure file handling before public activation. The website forwarding flag stays disabled. The broader private backend security review remains open.

## 26. M4 — Secure administration and certificate verification candidate (2026-12-02 IST)

- Owner confirmed the old authenticator and certificate administration features are required and requested secure routes. Implemented the rebuilt portal on the existing site architecture and coordinated backend contract; legacy Vite source and homepage stay intact. Managed Google sign-in and TOTP, same-origin operation proxy, old admin route compatibility redirects, private certificate listing/issuance, local QR/template export and minimal public `/verify/[certId]` are included.
- Both secure operations and public verification remain disabled by default. No production credentials, identities, certificate data, or private operational findings are included. Cloud Auth/Identity Platform configuration, approved administrator UID, actual user enrollment, data/QR compatibility, rate limits, privacy and coordinated release acceptance remain pending. See ADR 0008.
- Verification on Node.js 22: strict-engine clean install, lint, TypeScript, 27/27 unit tests, production build, and zero production npm audit findings. New Chromium operations tests 2/2 passed. Full browser suite 39/40 passed on recovered Chromium; existing cross-tab theme test passed isolated rerun (40 of 40 tests passed across runs, not a single clean suite). No real authentication, cert writes, or production deployment tested. Private backend candidate separately verified with 19/19 tests and zero audit findings.

## 27. Release readiness and owner-confirmed hiring integration (2026-12-02 IST)

- Owner deployed the existing secure backend after all 19 backend tests passed. Live unauthenticated private operations reject access and public verification of a nonexistent synthetic ID returns invalid. Both submission endpoints acknowledged explicitly authorized synthetic writes. Owner confirmed the hiring row contains the expected ten fields including role mapping, No Resume and timestamp; earlier legacy contact readback is also confirmed. Latest contact subject and single-row readback still require confirmation. No retry or cleanup of live records.
- Aligned the rebuilt site's hiring form/adapter with the deployed text-only contract: no file input, reject submitted résumé fields, limit request size, and clarify uncertain mutation outcomes. Updated the preview notice. Existing marketing design and legacy root remain unchanged. Sending notifications remains a backend setting; owner elected to keep them enabled.
- Website release candidate passes 27/27 unit tests, lint, typecheck, production compilation, no production audit findings and 18/18 focused browser tests. Prepared optional standalone server packaging and a separate hosting-preview configuration (ADR 0009); standalone build and nine local HTTP smoke checks passed (including disabled API responses and noindex). Docker image build and deployed proxy/auth acceptance remain untested. No cloud deployment or DNS change by this branch.
- Remaining owner acceptance: confirm latest contact and uniqueness, approve privacy/access/retention/consent/abuse controls, configure Firebase administrator allowlist and managed TOTP, verify existing QR links and synthetic certificate operations, then approve the staging/production release. Do not share actual records or authentication secrets.

## 28. Branded credential operations UI (2026-12-02 IST)

- Owner requested that all remaining administration, authenticator and certificate screens match the single-page website before live tests. Reused existing logo, Space Grotesk/Inter, cyan actions, dark/light theme, original particle artwork and semantic color/surface tokens. Shared sticky utility chrome, step-based Google/TOTP access, local QR setup disclosure and mobile layouts; private workspace includes issuance, real-count states, searchable loaded registry, QR/template export; public lookup differentiates idle/loading/invalid-input/valid/not-found/unavailable. Added one footer link to public verification; landing hero/sections, private redirect paths and original QR URLs remain unchanged.
- Existing Firebase Auth controller, verified TOTP gate, backend route contracts, no-store/noindex flags and disabled preview defaults are unchanged. No secrets, live reads, writes, auth enrollment, hosting or production changes. UI fixture is explicitly synthetic, rendered only in a temporary isolated local app with operations/submission flags off; no fixture route in the actual website.
- Verification: clean Node 22 install, lint, typecheck, 27/27 unit tests, production build, zero production npm audit findings. Full Chromium regression initially 39/42; invalid-input assertion scoped to avoid framework route announcer, and the existing mobile-menu animation/cross-tab theme timing cases passed isolated reruns. Additional public verification responsive test passed; 43 distinct normal browser checks passed across runs, not a single clean full-suite pass. Two isolated interactive fixture tests passed at 390 and 1440px in both themes (Google entry, enroll QR, code challenge, registry search, synthetic export, sign-out). Reviewed rendered screens and public valid result. No live Firebase/certificate test or Mac acceptance yet.
- Next: owner local UI acceptance first, then real Firebase administrator UID/TOTP setup, live certificate acceptance, and approved staging/release. See `apps/web/DESIGN.md` and ADR 0008.

## 29. Certificate artwork, PNG/PDF and Drive export (2026-12-03 IST)

- Owner's live walkthrough confirmed moving from the backend's 401 to 403 after the modular Firebase Admin SDK fix (backend PR #5), then successful primary authorization and Firebase TOTP enrollment/challenge. Dashboard requests reached the existing certificate registry, with verification count 502 reported; the `VERIFICATIONS!A2:B` tab/schema must be owner-checked. Count is historical records only, not automatic event tracking. Do not claim real certificate issuance or production deployment yet.
- Owner requested restoration of the legacy template/QR workflow. The old canvas had PNG/PDF downloads and an upload button with a placeholder GCS URL. Added existing-certificate selection (no duplicate issuance), local image composition/preview, PNG and lazy-loaded PDF download, and explicit Google Drive PNG export with separate least-scope OAuth consent. Real Firebase authorization remains unchanged; recheck the TOTP session before transfer. Artwork stays local unless the administrator explicitly saves the composed PNG to the selected Drive account. No server secret, token persistence, new Sheet columns, public sharing or automatic retry. Drive feature defaults off until owner enables API and configures a public Web OAuth client ID. See ADR 0010 and README setup/test steps.
- Verified clean npm install, ESLint, strict TypeScript, 31/31 unit tests (Drive helper 96.72% line coverage), production build and zero production dependency audit findings. All five normal operations Chromium tests and three isolated UI fixture tests passed after recovering from a missing default Chromium executable; the new fixture selected an existing record, composed synthetic artwork, downloaded files with valid PNG/PDF signatures, mocked consent/upload and checked 390px/dark and 1440px/light layouts. No real Drive upload, provider configuration changes, certificate mutations or deployment. For owner acceptance, enable Drive API and OAuth client, then save synthetic artwork and confirm private file ownership/access before real use.

## 30. Existing HeartFelt private certificate archive (2026-12-03 IST)

- Owner selected `heartfelt-6a946.firebasestorage.app` rather than the auto-managed Cloud Functions source and upload buckets. Archive new composed PNGs only at `certificates/dil-v2/<registered-cert-id>.png` using existing backend managed identity, registered ID check, TOTP, bounded image validation and create-only generation precondition. Existing certificate files and Sheet records untouched; no public link or automatic retry. PNG/PDF remain local and Drive remains optional (hidden when not configured).
- Backend review branch `feat/private-certificate-archive`, PR #6 (commit c21b7a700e619493f86be84d5a7d961712217ba5). Both archive flags default off. Owner must verify effective bucket IAM/public access, existing Firebase Storage rules/retention and uniform bucket-level access before granting conditional prefix-only object creator permission. No live bucket write, rule changes or deployment has occurred. See ADR 0011 and backend README.
- Verified clean Node 22 installs, backend syntax check and 27/27 tests, website lint/strict TS and 35/35 unit tests, production build, zero production dependency audit findings both repos. All 3 isolated Chromium UI fixture tests (including synthetic archive and PNG/PDF/Drive), 5 normal operations tests passed. No live auth or storage changes. Verification count 502 remains a separate issue; production cutover and synthetic archive readback are pending.

## 31. Published certificate artwork on existing verification URLs (2026-12-03 IST)

- Owner requested the stored certificate PNG on /verify/[certId], while keeping the same IDs and verification metadata. Added opt-in per-image publish/hide controls with recipient-permission confirmation in the TOTP-admin workspace, fixed PNG-only public route/proxy (registered ID, metadata marker, generation pin/recheck, size bound, no-store/noindex), and responsive verification artwork/fallback. No auto-publication, public bucket links, archive overwrites or Drive migration.
- Owner reported the HeartFelt bucket is in a different project from the beermuggame backend, location ASIA-SOUTH1, fine-grained access (uniform=false), public access prevention inherited. Cross-project scoped get/update + create access requires a reviewed solution; conditional bucket IAM cannot yet be used. No cloud permission, rule or real object changes. Keep both storage and public preview flags off pending safe resolution. See ADR 0012.
- Node 22 back end: 31/31 tests including installed Storage SDK local HTTP PATCH/precondition regression, zero production audit findings. Web: clean install, lint, strict types, 40/40 unit tests, production build, zero production audit findings; 3 fixture browser and 6 operations browser tests passed using synthetic artwork. Existing certificate count 502 remains independent. Live image readback, actual recipient permission and deployment remain pending.

## 32. Dedicated certificate bucket approved and created (2026-12-03 IST)

- Owner successfully ran `gcloud storage buckets create gs://dil-certificates-775877524546 --project=beermuggame-e46d3 --location=us-central1 --uniform-bucket-level-access --public-access-prevention`. Replaced the proposed cross-project HeartFelt destination in both backend allowlist and frontend confirmed-path validation. Only new certificate PNGs at the existing prefix; no migration, Drive import, deployment-bucket access or automatic publication.
- Current backend PR #7 and website PR #5 receive the focused destination update; keep feature flags off until bucket configuration and scoped IAM are confirmed, followed by the owner's deployment and synthetic upload/publish/hide readback. Existing project-wide Editor grant on managed runtime identity has previously been reported; a conditional custom role is not a restriction on that inherited role. Separate permission review is still required.
- Verification: clean Node 22 installs, 31/31 backend tests, 41/41 website unit tests, ESLint/strict types/production build, 3 Chromium fixture and 6 operations browser tests, zero production audit findings. Explicit regressions reject old and deployment buckets. See ADR 0013. No live storage write, auth change, permissions grant or deployment by the agent.

## 33. Owner live certificate acceptance and frontend deployment approval (2026-12-03 IST)

- Owner verified dedicated bucket properties (US-CENTRAL1, PAP enforced, uniform access true), custom IAM role and conditional prefix binding after retry; prior broader IAM is not removed. Backend PR #7 merged main 21ef6b362b3407ad7a63ae031bd2ea23a839bc2c. Owner ran 31/31 tests and successfully deployed the function; safe config readback confirmed exact bucket, enabled archive/public image and expected runtime identity. Website PR #5 merged main ab72ad07e47657618171ac049409bbca52c80ee0.
- **Owner explicitly confirmed live certificate upload and live certificate image display passed.** Do not infer live hide, duplicate rejection, unauthorized reads, verification-count 502 resolution or final privacy approval. Keep historical records unchanged.
- Fresh full frontend release check passed Node 22 clean install, lint, strict TS, 41/41 unit, 44/44 Playwright Chromium, production dependency audit zero findings. Dockerfile-equivalent standalone indexable build and server smoke returned 200 for homepage/admin/verify/legal/robots/sitemap, with submission gate disabled and canonical sitemap. Prior 3 visual fixture tests passed. Local evidence only; no authenticated production deployment from agent environment.
- Owner authorized frontend deployment: Cloud Run Next.js service plus existing Firebase Hosting with pinned revision, preview before live cutover, preserve prior Hosting release, least-privilege website identity, no private credentials in image, controlled feature flags and final privacy/release checks. Cloud Run/Firebase CLI operations must be performed in owner's authenticated Mac environment. No new hosting or production domain switch yet. See docs/WEBSITE_RELEASE.md.

## 34. Website v2 live and outstanding launch gates (2026-12-03 IST)

- Owner created dedicated website service account, then deployed `dil-website` Cloud Run revision `dil-website-00001-pm6` with 100% traffic and the existing Firebase Hosting site (no separate Hosting site/preview). The frontend source was the latest committed main at `276f6ae20a72e8ad0492a779af0b77a05c307db7`; uncommitted screenshot refreshes were preserved locally, not included in the clean source archive.
- Verified current public homepage on the canonical custom domain and both default Firebase Hosting URLs. Live theme toggle passed. Public `/verify` rendered and a non-existent synthetic ID returned “Certificate not found”; `/admin-login` rendered sign-in and authenticator information without accessing private records. The website data-use notice and original BeerMug privacy/terms opened. No real record, live write, authentication or production configuration change occurred in the agent check.
- Live homepage still reports `noindex, nofollow` and both inquiry/hiring form buttons remain disabled after availability check. These are intentional release gates, not deployment failures. Final privacy and conversion readiness (including latest contact subject/uniqueness, access/retention, consent evidence and abuse controls), managed authenticator acceptance on canonical host, registry count resolution, approved hide/duplicate/negative certificate checks, SEO build/indexing, production performance/accessibility and rollback/monitoring evidence remain outstanding. See [post-launch acceptance](docs/WEBSITE_RELEASE.md). Prior user-reported certificate upload/display and local 41 unit/44 browser/31 backend tests remain scoped evidence, not a claim of full production acceptance.

## 35. Live form activation and production optimization (2026-12-03 IST)

- Owner confirmed administrator login/TOTP/count and secured certificate administration passed on the live domain. Owner enabled production contact/hiring on Cloud Run website revision dil-website-00002-7q2 and existing Firebase Hosting. /api/submission-status returned enabled:true; independently confirmed both forms display enabled submit controls. No duplicate submissions or backend changes. Existing privacy approvals/consent evidence are not implied.
- Owner-shared PageSpeed report baseline: desktop performance 69, mobile 51; both accessibility and best practices 100, SEO 69 due to blocked indexing. Desktop/mobile TBT 4,740/21,850 ms, LCP 0.5/4.1 s. No field data. Prepared opt-in lazy 3D with loading skeleton, static SSR fallback, on-demand render scheduling and smaller GPU load; resized brand image (180,068 → 16,524 bytes); lazy responsive portfolio blur placeholders and asset cache. Maintained original design, theme, URL and API contracts. Added keyboard focus enhancements, revised accurate production privacy notice, liveness and safe submission outcome logs.
- [Optimization and acceptance](docs/PRODUCTION_OPTIMIZATION.md) records baseline, unapproved proposed retention and monitoring, consent/rights/security gaps and measurement plan. [Release runbook](docs/WEBSITE_RELEASE.md) records explicit indexing build and existing Hosting promotion. No new analytics service, changes to live data, or production deployment by agent. Actual performance improvement requires new PSI runs after rollout.
- Candidate local evidence: lint/typecheck/41 of 41 units; default and indexable standalone production builds; 12 HTTP route/asset checks in each (canonical sitemap, noindex restrictions, uncached health/status, logo size/cache). Fresh browser execution and clean install blocked by missing Chromium binary and incomplete offline package cache. New Playwright cases are compiled/listed but require Mac/CI execution before release.


## 36. Public indexing enabled and Lighthouse SEO target achieved (2026-12-03 IST)

- Owner built the merged frontend commit 766a9ccea3ffdd9369fd5716c7573f5603948476 with `_ALLOW_INDEXING=true` (Cloud Build 8a8cab91-72e3-4df8-a687-92b91c8a5f43 SUCCESS); Node 22 clean install with zero reported vulnerabilities, Next.js build/TypeScript/static generation passed. Owner deployed `dil-website-00005-j5m` at 100% traffic and successfully pinned the existing Firebase Hosting release. No backend or application source changes were required for SEO.
- Agent independently verified ten canonical live endpoints returned 200: home index/follow, robots Allow /, sitemap three canonical public URLs, admin/verify/website data-use notice noindex, inspected API responses noindex and no-store, health ok, submissions enabled. No private record or live mutations. Dynamic certificate ID noindex confirmed in source only. Agent unit test run 41/41 passed, 95.84% tested-module line coverage; full fresh local build/browser regression not claimed.
- Fresh PageSpeed Insights, 17:35 IST, Lighthouse 13.6.0: mobile performance 51→97, desktop 69→100; both accessibility and best practices 100→100; **both SEO 69→100**. Mobile TBT 21,850→20 ms, desktop 4,740→10 ms; mobile LCP 4.1→2.5 s, desktop 0.5→0.5 s. One lab run each; no field data; no promise of ranking or index inclusion. [Evidence and full metrics](docs/PRODUCTION_OPTIMIZATION.md#verified-production-result--3-december-2026-ist), [release record](docs/WEBSITE_RELEASE.md).
- SEO Lighthouse goal closed. Submit canonical sitemap in Search Console and inspect homepage separately; structured-data manual validation, real-user Core Web Vitals, privacy/security follow-ups, monitoring and exact Hosting rollback reference still outstanding. Keep preview builds noindex by default; preserve authenticated boundaries and existing legal/QR URLs. No separate architecture change or release required for documentation.


## 37. Search Console acceptance (2026-12-03 IST)

- Owner reported Google Search Console for the existing Domain property: sitemap last read 2026-12-03, 3 discovered pages, 0 discovered videos; homepage URL Inspection shows “URL is on Google”, “Page is indexed” and HTTPS passed. Homepage indexing and sitemap discovery are therefore owner-confirmed, not independently authenticated by the agent. The latest crawl timestamp, selected canonical, separate legal-page index status and re-index request are not yet supplied. Do not infer search ranking or indexing of all three URLs.
- Sitemap submission/discovery and homepage index presence confirmed on owner evidence; no duplicate submission, DNS, DNS verification, account permissions or production changes. If needed, owner may run live URL test and request a single recrawl of the newly deployed homepage. Manual structured-data validation, field metrics and remaining privacy/security/operations checks stay open.


## 38. Production monitoring preparation (2026-12-03 IST)

- Owner merged Search Console acceptance and requested the next milestone. Agent read-only checks: public health HTTP 200 / status ok and submission status HTTP 200 / enabled true. Single remote response timings are not a performance baseline. Existing website server logs emit submission_outcome with kind/outcome/durationMs only for acknowledged/unconfirmed submissions; no new telemetry or personal-data logging introduced.
- Prepared [monitoring runbook](docs/PRODUCTION_MONITORING.md) and [Cloud Run dashboard JSON](ops/monitoring/cloud-run-dashboard.json) using native metrics for the existing project/region/services dil-website and app. Seven charts, separate service series, container requests/4xx/5xx rates, p95 request latency/CPU/memory, mean instance counts. Local JSON and query-scope assertions passed; actual Cloud Monitoring API validation remains pending authorized owner access. No monitoring resources, notification channels, alert policies, budgets, deployment or site code changed.
- Next: owner read-only inventory to avoid duplicates; validate and provision dashboard and one canonical uptime check after cost review, verify actual data/notification channel, set calibrated alerts and owner-approved budget. Do not report unique visitors from Cloud Run requests or lead conversion rates from acknowledgment logs. Search Console baseline provides search metrics; GA4/external tracking remains gated by explicit privacy/consent approval. No automatic shutdown or forced outage.


## 39. Monitoring activation in progress (2026-12-03 IST)

- Owner pulled merged PR #13 (4b767c6), listed Cloud Run app-00024-diz and dil-website-00005-j5m; no existing dashboards/uptime/policies listed. Dashboard validate-only succeeded and actual create returned 7c436136-c2df-4cde-ba65-3562a276ac15. Chart data/readback still pending.
- Uptime create rejected unquoted JSONPath exact-match content with INVALID_ARGUMENT. Updated runbook to use a JSON-encoded string argument; local shell/JSON argument regression passed, actual cloud create/readback pending. Do not repeat dashboard creation, redeploy or enable alerts without verified channel.

## 40. Monitoring alerts: owner activation and remaining policy helper (2026-12-03 IST)

- Owner confirmed dashboard listing and successful creation/listing of the corrected HTTPS uptime check (5-minute period). Created an enabled email channel DIL Production Alerts. Owner also created and verified enabled downtime and 5xx alert policies. Resource existence is confirmed; actual chart/check outcomes, condition data and notification delivery remain unverified.
- Prepared `ops/monitoring/create_alert_policies.py` for owner preview and explicit creation of missing p95 latency, CPU, memory and SSL expiry policies. Fixed scope project/region/services, latency >2s with at least 20 requests/5m for 15m, CPU >80% and memory >85% for 15m, SSL <15 days for 10m. 5xx uses >5% plus >=5 errors/5m for 10m. Thresholds are initial operational triage, not guarantees. No new uptime check or collector, no forced outage, automatic resizing, DNS, app deploy or budget.
- Nine local unit tests passed (policy shape/scope, preview, channel and check preflight, duplicate and existing-policy safeguards, create failure), using mocks only; Cloud API validation pending owner execution. See [monitoring runbook](docs/PRODUCTION_MONITORING.md). Do not store real recipient addresses or use lead/request data as unique visitors.

## 41. Production monitoring provisioning complete; budgets excluded (2026-12-03 IST)

- Owner merged PR #15 (main `d3436e0`), reviewed all four policy definitions and completed the explicit apply command. Final readback lists exactly six enabled policies: downtime (CRITICAL), 5xx (ERROR), p95 latency, CPU, memory and SSL expiry (WARNING). IDs are recorded in [production monitoring](docs/PRODUCTION_MONITORING.md). No redeploy, new collectors, DNS or real-data changes.
- Owner declined budget creation. Account-level budget inventory returned no rows; an earlier command implicitly selected an unrelated default CLI project for Budget API enablement. Do not alter unrelated projects or provision a budget/spend cap/automatic remedy. For future approved billing calls use explicit project/quota project scope.
- Requested resources are provisioned, not fully accepted: actual multi-location uptime data, dashboard series and alert condition evaluation/delivery remain to be verified; seven-day baseline, aggregate outcome and Search Console performance review stay open. No fake or induced production incident; no external analytics without privacy/consent approval.

## 42. Owner monitoring acceptance and aggregate baseline next (2026-12-03 IST)

- Owner merged PR #16 at `3735467` and reported all working after the Uptime checks, Dashboards and Alerting console review. Record qualitative owner acceptance of operational monitoring; do not infer specific uptime percentages, individual time-series points or actual notification delivery.
- Next: use existing seven-day Cloud Run trends and bounded grouped submission-outcome counts (at most 200 entries), plus Search Console's 28-day aggregate clicks/impressions/CTR/position. No unique visitors, session or conversion-rate claims without valid measurement. No third-party analytics, new log metric, data export, budget or redeploy; privacy/retention decisions remain gated.

## 43. Search Console historical performance baseline (2026-12-03 IST)

- Owner screenshot of the existing Domain property `devinnovations.co.in`, Performance report, Web (text), three months: 20 clicks, 787 impressions, 2.5% average CTR, 18.6 average position. This is the three-month historical baseline, not a 28-day window or evidence of post-release gains.
- Most of the period precedes the December 3 optimized/indexing-enabled build. No attribution of chart spikes, ranking guarantees or unique-visitor claims. Record matching 28-day totals and query/page breakdown, then compare against a complete post-release window; aggregate form outcome counts and seven-day Cloud Run numerical trends remain pending. No website, DNS, indexing, tracking or budget changes.

## 44. Search query review and preferred site-name candidate (2026-12-03 IST)

- Owner supplied eight visible rows from the three-month Web Queries report; six apparent brand variants sum to 9 clicks / 195 impressions. `dev innovations` has 64 impressions and 0 clicks, but query position is absent and name is ambiguous. Exact counts and calculated CTR are documented in production optimization. No conclusions about all queries or non-brand demand.
- The homepage has truthful Organization markup, full-brand OG site name, branded metadata and approved service descriptions. Added independent homepage-only WebSite JSON-LD with official brand, canonical URL and canonical-domain fallback; keep title, descriptions, services, indexing switch, UI and legacy routes unchanged. No fake alias or competitor keyword targeting. Site-name guidance is a preference, not a ranking promise. Candidate not deployed; wait for query positions, 28-day totals and post-release observation.

- Verification: focused unit test reproduced missing markup and passed after implementation; clean dependency install, lint, strict TypeScript, 42/42 unit tests, both crawl-gate builds passed on Node 24.22.3. Rendered schema/canonical/noindex assertions and 8 preview + 4 indexable HTTP-level e2e checks passed. Seven selected visual tests blocked by missing Chromium executable; browser download returned 403. Full browser CI / production Node 22 acceptance pending; no deployment.

## 45. Site-name markup deployed and live readback (2026-12-03 IST)

- Owner merged PR #19 at `c699cbbc14cc209f5e28ded0097c68dec3702f57`. GitHub Actions run 47112072945 completed successfully, including full Chromium Playwright checks; earlier local browser installation limitation closed by CI. Owner built with indexing enabled (Cloud Build 37f4775b-fb1b-4234-b0c8-d9d62fc7a385, image digest recorded in WEBSITE_RELEASE) and deployed `dil-website-00006-nqh` at 100% of traffic; Firebase Hosting release succeeded.
- Independent public readback: exactly one WebSite plus original Organization node, canonical and index/follow; ten routes HTTP 200, robots allow, exactly three sitemap URLs, draft/admin/verify noindex, health ok, submissions enabled. No real data writes or protected lookups. No backend, DNS, monitoring or budget change.
- Live schema implementation complete; Google's actual site-name choice, recrawl, ranking/CTR change or fresh Lighthouse score remain unverified.
- Owner confirmed Search Console's live test “URL is available to Google”, the exact new WebSite JSON-LD in tested HTML (official name, canonical URL and domain alternateName), and Request Indexing on 2026-12-03 IST. Earlier attached HTML showed the legacy Vite version; independent readback returned the new Next.js homepage with both schemas for browser, Googlebot and Google-InspectionTool user-agent strings (not authenticated Google crawls). Owner's later confirmation resolves the tested-HTML uncertainty. Actual Google index refresh and selected site name remain pending; no duplicate indexing requests, sitemap submissions or redeployment. Next collect a full 28-day Search Console baseline with queries and pages, including CTR and average position, and compare equivalent completed post-recrawl periods.

## 46. Privacy and production security hardening — first candidate (2026-12-03 IST)

- Owner requested beginning with privacy and production security using the 12 approved project-local skill playbooks. Reviewed all and applied the relevant security, TDD, TypeScript/coding, Git and verification guidance. Reused the existing single-page architecture, live form contracts, legacy data/QR boundaries and approved crawl settings.
- Confirmed current backend's route-specific HTTP 200 single-row write acknowledgement in its authorized source. Candidate website now requires that exact receipt with bounded streamed validation, rejects unexpected form fields and all files, preserves no-store responses, and never retries a mutation. No new dependency, payload keys, data log, personal-data storage, backend change or additional marketing page.
- Tests-first reproduction: three initial new regressions failed against baseline, then passed on implementation; five new unit cases total. Node 24.22.3 clean dependency install, lint, strict TypeScript, 47/47 unit checks (submission adapter 100% measured line coverage, 97.37% branch; overall instrumented line coverage 96.27%), default and index-enabled builds, zero reported production dependency vulnerabilities. Preview full Playwright attempt: 9 HTTP-level passes, 43 browser tests blocked at launch (system Chromium symlink target missing; Playwright download denied). Four indexable HTTP-level checks passed. Full browser CI required before release. No production testing with real data.
- [Privacy and security hardening plan](docs/PRIVACY_SECURITY_HARDENING.md) records existing approved evidence, unapproved retention proposal, read-only IAM/key metadata inventory and remaining acceptance gates. Owner approval required for final notice, retention and rights processing; backend/schema changes, authoritative cross-instance abuse and durable idempotency, consent evidence, effective permissions and historical credential review remain separate. Do not record private findings, secrets or personal data here. No cloud changes, deployment or new submissions.

## 47. Scoped production access-hardening acceptance (2026-12-03 IST)

- Privacy candidate PR #21 merged at `684590ca792dd752387963a4e9c2c34867b9a204`; Web rebuild checks run [47118545230](https://github.com/sharan036/dev-innovations-labs-2026/actions/runs/47118545230) completed successfully, closing the candidate's earlier local browser-run limitation at CI level. Candidate remains undeployed.
- Owner approved and executed separate, scoped access-hardening maintenance. Owner-confirmed configuration readback and public health `{"status":"ok"}` and submission availability `{"enabled":true}` passed after the changes. The owner also confirmed existing admin/certificate behavior before the final maintenance action. These are limited checks, not proof of every effective permission or fresh production write.
- Credential observation is in progress; review normal authenticated backend operations before closing access acceptance or authorizing any irreversible cleanup. No new test records, agent deployment, DNS changes or budget creation. Keep all sensitive IAM/credential findings in authorized private records only.
- Next: resolve retention and privacy-notice decisions during the observation window; preserve the existing public release until separate owner promotion approval. Consent/withdrawal, abuse/idempotency and remaining privacy/operations checks remain open.

## 2026-12-04 IST — P01–P04 privacy audit candidate

- Owner approved the operating-design review triggers (closed inquiry 180 days, unsuccessful application 90 days, annual certificate review; no automatic deletion), existing HR privacy request email, and a reviewable consent implementation candidate. The previous 30-day log proposal is superseded pending applicability/retention inventory; review official Indian DPDP phased commencement and CERT-In Directions.
- Draft versioned notice and matching versioned submission adapter record route-specific caller acknowledgment in the same single-row backend write. Exact notice version required, no old-endpoint fallback, no new data store or dependencies, no additional tracking, no historical consent backfill. Backend gate defaults off. No change to live schema, flags, data, IAM, certificate, legacy policy or production release.
- Earlier P01 merged adapter is independently deployable; capture prior Hosting version/revision and verify health/availability/robots/sitemap after owner release. P02/P03 operational and legal checks and P04 schema, isolated test and rollout approval remain open. See docs/PRIVACY_RIGHTS_AND_RETENTION.md and ADR 0014.

## 2026-12-04 IST — P01 production acceptance and test cleanup

- Owner built and deployed pinned P01 source `bcc240386aef6c20c92d2aa4f4ed0a384f6cc76b` with indexing enabled (Cloud Build `8c9c3f39-1fde-46a6-971e-3f084c88aa88` SUCCESS; zero reported dependency vulnerabilities). Cloud Run `dil-website-00007-qzp` serving 100%; Firebase Hosting repinned successfully. Owner health/status/robots checks passed. Exact previous Hosting release and version captured; see docs/WEBSITE_RELEASE.md. No fresh live submission or changed backend configuration.
- Consent candidate website PR #23 and backend PR #11 are merged; website CI run 47278248188 passed. These are source candidates only; do not release current main until the matching backend, schema, actual notice and rights process approval gates pass. P01 is separately live.
- Owner requires no retained test dumps or temporary data. Use synthetic isolated test data, disposable test output/fixture directories, cleanup on success/failure/normal interruption, and no persistent test uploads; preserve aggregate test counts and release/rollback/requisite statutory evidence. Actual historical production synthetic records require exact references and separate scoped cleanup verification; never guess or bulk-delete.
- Cleanup candidate validation: 55/55 web unit tests (six new disposal cases), lint/typecheck and preview build passed; eight HTTP Playwright checks and intentional failing run verified no surviving runner-owned output or Playwright transform cache. Full browser CI remains the final test-runner gate. No customer records, real submissions or production deployment needed for this change.

### 2026-12-04 IST — P02–P04 owner-approved operating decisions

- Owner adopted monthly review, seven-day internal acknowledgement target, restricted rights case register and legal holds; confirmed Dev Innovations Labs identity, monitored HR privacy email, 18+ recruitment, Google overseas processing; chose optional hiring phone/LinkedIn.
- v2 matched candidate increments notice to `dil-website-v2`; keeps protocol `/consent-v1`, old API validation and existing spreadsheet layouts. Blank optional fields remain blank in C/D. Notice describes adult assertion, purpose and possible offshore transfer. No production change, retention/deletion, new key, real data write, or release implied.
- P02–P04 stay partial until actual inventory/rights procedure, approved public notice and physical schema/isolated acceptance/coordinated production evidence are recorded. [Acceptance checklist](docs/PRIVACY_ACCEPTANCE.md). No test data dumps; remove synthetic fixtures and preserve release/log evidence.

## 2026-12-04 IST — P02–P04 production acceptance

- Owner confirmed retention inventory, restricted privacy case register, monthly review and verified withdrawal operational; monthly reviews/legal holds adopted. Owner manually checked `ContactUs!F:I` / `HiringData!K:N` empty, added exact approved headers and confirmed no conflicting downstream formulas/dependencies. Automated read-only check hit 403; no extra IAM grants. Owner CLI readback: 30/400-day global log retention (400 locked), certificate archive US-CENTRAL1 and 7-day soft delete. Track statutory applicability/location/minima, not legal certification.
- Website v2 CI 56/56 unit and 53/53 browser; backend CI and Mac 40/40 tests, 98.77% line coverage, zero reported dependency vulnerabilities. Mock/loopback and in-memory withdrawal tabletop passed, including identity/exact-row/hold restrictions and cleanup; no raw fixture or synthetic production record.
- Backend PR #13 `430f15dd08691fe966af64566ce350377feb6add` staged `app-00026-wab`, gate enabled on `app-00027-wez`; configuration preserved, 100% traffic. Website PR #25 `d442b1ef4f6a6e9b82daae428792e4535d80158a` built with indexing on (Cloud Build `02572b1d-4186-4bdb-88b1-67788beacaab`, SUCCESS), image digest `sha256:6c3a956296aab443cce75994afe448fd27d9e224cb2bd0ce047e392d289de9a2`, revision `dil-website-00008-lwh` 100%; Hosting pin released. Owner live health ok, submissions enabled, version v2 notice/forms passed, robots allows, temporary website directory cleanup passed.
- Prior website `dil-website-00007-qzp` / `fh-6f25e4125181002b`; prior backend stage with gate off `app-00026-wab`. Keep rollback history/pin; exact prior Hosting release ID not retrieved (REST 403, CLI live channel confirmed). Roll back website first.
- Internal audit P02–P04 now complete at scoped operational/release level, 77.5/100 (+7.5 from 70). No verified fresh real receipt/live withdrawal or universal legacy consent coverage claimed; actual outcomes, legal applicability/log retention and remaining audit checkpoints still tracked. See [privacy acceptance evidence](docs/PRIVACY_ACCEPTANCE.md#production-acceptance-evidence--2026-12-04-ist) and [website release evidence](docs/WEBSITE_RELEASE.md). No additional release needed for documentation.

## 2026-12-04 IST — Audit evidence reconciliation

- Owner requested checking yesterday's completed work before listing S01–S04, F01, O01–O03 and SEO01 as pending. Reviewed existing conversation/owner readbacks and current committed website/backend source and documentation. See [current audit](docs/PROJECT_AUDIT.md) for accepted scope vs specific remaining evidence; previous historical entries are retained. Audit remains 77.5/100, P01–P04 20/20; no duplicated points and no unsupported per-row allocations.
- S01 has bounded per-instance limits and exact no-retry receipt semantics, not authoritative cross-instance limits/durable idempotency. Scoped credential mitigation and IAM changes already accepted; observe authorized dependencies and privately verify effective permissions before further changes. S04 core certificate flows accepted; use isolated regression and prior owner evidence, only follow up specifically undocumented live security/withdrawal outcomes.
- F01 prior contact/hiring and current isolated consent tests are valid; only ordinary production receipt/notification confirmation remains. O01 memory optimization delivered initial 95.95% to 43.95% median p95 (old 131/new 8 points); observe representative later-revision workload. O02 known rollback refs retained, exact latest prior Hosting release ID unavailable (403). O03 requested monitoring operational, actual memory alert delivered, numerical seven-day/submission baseline outstanding. SEO01 technical target and live markup/index request complete; refreshed index, 28-day traffic and field data remain observations.
- Do not repeat production tests, deploy, create budgets or retain temporary test data. Documentation-only change; no fresh runtime/CI execution or private records acquired.

## 2026-12-04 IST — Optional résumé upload candidate

- Owner requested adding résumé upload to hiring. Website and backend candidates add optional PDF-only (2 MiB) support with a separate v3 hiring acknowledgment, private scan-before-store architecture, opaque private reference in existing HiringData F and no change to other schemas or certificate routes. Existing contact and no-file hiring remain available.
- Both upload flags default off; no infrastructure or production changes. The proposed scanner, dedicated bucket, restricted IAM, retention/orphan review, authorized reviewer workflow and authoritative S01 abuse controls must be accepted before enabling. See [activation checklist](docs/RESUME_UPLOADS.md) and [ADR 0015](docs/adr/0015-private-resume-upload.md). No score increase for unactivated candidate; recorded audit remains 77.5/100.
- Isolated tests use synthetic payloads and mock dependencies; actual container/engine and production acceptance remain outstanding. Do not retain temporary test artifacts or create production dummy data.
