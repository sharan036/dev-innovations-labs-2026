# Dev Innovations Labs — Website v2

**Engineering ideas into digital products.**

Dev Innovations Labs is a digital product engineering company. This repository contains the original company website and a new, original website being built from scratch: a customer-facing platform for showcasing capabilities, client work and products, generating qualified inquiries, publishing genuine openings, and supporting secure operational workflows.

- **Website:** https://devinnovations.co.in/
- **Repository:** https://github.com/sharan036/dev-innovations-labs-2026
- **Active development:** `development`
- **Status:** M1 foundation and immersive 3D landing page implemented in `apps/web/`; legacy site retained, no deployment.

## Documentation

| Document | Purpose |
| --- | --- |
| [PROJECT_MEMORY.md](PROJECT_MEMORY.md) | Living record of legacy architecture, decisions, risks, and progress |
| [Competitor research](docs/COMPETITOR_RESEARCH.md) | Seven public technology-company website benchmarks, sourced observations and DIL-specific opportunities |
| [Project hierarchy and architecture](docs/PROJECT_HIERARCHY.md) | Full sitemap, route structure, proposed code tree, integration/security boundaries, compatibility plan, and milestones |
| [Required ECC skills](docs/REQUIRED_SKILLS.md) | 12 project-local ECC-derived foundation playbooks, plus future recommendations |
| [Design system](apps/web/DESIGN.md) | Logo-derived colors, typography and layout direction |
| [Architecture decisions](docs/adr/README.md) | Architecture decision records |

## 1. Vision

Create a credible, distinctive, responsive website for startups and businesses looking for engineering partners. It should help visitors understand what we build, see genuine delivery evidence, and contact us easily.

Proposed business positioning: **digital product engineering** with a focus on web/mobile development, product design, AI & automation, cloud/DevOps and Web3. Confirm additional specialties, portfolio details, team claims and published offers with the owner before launch.

## 2. Website modules

| Module | Purpose |
| --- | --- |
| Home | Brand promise, capabilities, selected projects/products, process, contact CTA |
| Services | SEO-friendly capability pages with problems, deliverables, technology and work examples |
| Work | Approved client case studies, project screenshots, DIL's contribution and real outcomes |
| Products | First-party product catalog, accurate status and official product links (Purrcels is a candidate) |
| About & process | Company overview, values, how we plan, design, engineer, test, launch and support |
| Careers | Confirmed job listings, detail pages and secure application handling |
| Insights | Owner-approved technical articles, product updates and engineering content |
| Contact | Accessible, validated inquiry form and verified contact alternatives |
| Legal | Accurate site policies while preserving historical product-specific policy URLs |
| Certificate verification | Compatibility with existing QR links; minimal public verification |
| Admin | Later, fully authorized internal inquiries/applications/certificates management; never release the prototype insecurely |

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
| Hosting | Compatible Next.js server runtime or managed hosting; select after deployment assessment. Existing Firebase Hosting remains unchanged. |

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

The first page has navigation, six capability summaries, six selected projects (HeartFelt, TheROAC, DIL Agent, LeadOps, ChatBridge and MODRAN), the Purrcels product spotlight, process, about and contact links. Agent, LeadOps, ChatBridge and MODRAN use the owner-provided destinations; MODRAN links to the [SoulBound Flare web app](https://soulbound-flare.vercel.app/). HeartFelt and TheROAC use fresh screenshots captured from their public homepages; the four newer cards use labeled conceptual illustrations, not product screenshots. The inquiry links open email or WhatsApp rather than submitting to a live service. Search engines are blocked by default; see `.env.example` before an approved production release. The services directory and all six service detail routes are implemented; individual work/case study, product, company, legal, careers and backend routes remain pending.

### Appearance

The restored dark landing page remains the default. The sun/moon button in the header switches between dark and light appearance; the selection is saved in browser storage. Both themes retain the original layout, logo, imagery, copy, portfolio and particle-scene interactions. The daylight edition changes colors only (including the static scene fallback and WebGL materials), with no additional dependencies. See [ADR 0003](docs/adr/0003-local-appearance.md).

### Header motion

The navigation now stays fixed, gains a frosted brand-colored surface after the initial scroll, slides out when deliberately scrolling down beyond 120px and returns on upward scrolling. Desktop labels roll to a cyan accent on hover or keyboard focus, and the current section is underlined. The original responsive menu has a right-to-left reveal and an animated close icon. Reduced-motion preferences disable the rolling and automatic hiding; keyboard focus always reveals the bar. Both appearance modes are supported without a new dependency.

### Services (M2.1)

The landing page now links to `/services` and each capability's detail route. All seven pages are prerendered, use the shared DIL header/footer and appearance preference, and contain service-specific scope, use cases, delivery steps, related portfolio references where applicable, FAQs and contact actions.

| Capability | Route |
| --- | --- |
| Web development | `/services/web-development` |
| Mobile app development | `/services/mobile-app-development` |
| AI & automation | `/services/ai-automation` |
| Product engineering & UI/UX | `/services/product-engineering` |
| Cloud & DevOps | `/services/cloud-devops` |
| Web3 & blockchain | `/services/web3-blockchain` |

Four matching legacy `/services?type=...` URLs temporarily redirect to the corresponding detail routes. Legacy cybersecurity/data analytics need approved successor content before cutover; their root Vite implementation is preserved. Every implemented service has distinct canonical metadata and enters the sitemap only when indexing is explicitly enabled. No new backend, submission flow or hosting change. See [ADR 0004](docs/adr/0004-static-capability-routes.md).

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
- [ ] M2 — build core marketing, capability, work and product pages.
  - [x] Landing page and section navigation.
  - [x] M2.1 — services directory and six detail routes.
  - [ ] M2.2 — selected work directory and case study pages.
  - [ ] M2.3 — products directory and product detail pages.
  - [ ] M2.4 — about and delivery process pages; consistent cross-route navigation.
- [ ] M3 — implement validated contact, careers, content and legal pages.
- [ ] M4 — complete verified backend/auth/certificate/admin integrations.
- [ ] M5 — perform SEO, accessibility, performance, end-to-end and staging verification.
- [ ] M6 — controlled cutover on approved hosting, explicit release approval and rollback plan.

## 7. Contribution and release rules

1. Read [PROJECT_MEMORY.md](PROJECT_MEMORY.md) and [PROJECT_HIERARCHY.md](docs/PROJECT_HIERARCHY.md) before implementation. Update the memory when milestones, architecture decisions or evidence change.
2. Use `development` as the integration branch; use focused topic branches for substantial changes. Keep existing `main` and `feature/services-page` history intact.
3. No credentials, real applicant/customer records or private security findings in this public repository. Use environment configuration and safe test fixtures. Treat the legacy admin/auth prototype as a release blocker until privately reviewed and secured.
4. Build original designs and copy. Use only approved company information, genuine projects, real results and owned/authorized imagery; no competitor content or unsupported claims.
5. Retain the canonical domain, legacy legal URLs, public certificate verification links, existing backend contracts and data until migration has been tested and approved.
6. Run install, lint, type-check, tests where available and production build; document actual results. Test on staging and don't send real production submissions as tests.
7. Do not automatically deploy from this branch or change DNS, production hosting, backend records or payment/product systems. Release requires an explicit approval and a reversible cutover.

This repository is the company website project, not the source repository for its individual products.
