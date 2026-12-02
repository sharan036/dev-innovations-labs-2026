# ECC skill selection — Dev Innovations Labs

Reviewed: 2026-12-02 (IST)  
Project: DIL website v2 (Next.js App Router, strict TypeScript, Tailwind; secure server integrations planned)
Repository branch: `development`  
Status: **12 selected foundation skills adopted as project-local ECC-derived instructions-only playbooks.** No global install, upstream scripts, hooks or MCP setup.

## Source and trust boundary

- Official upstream: [affaan-m/ECC skills](https://github.com/affaan-m/ECC/tree/main/skills).
- Observed upstream revision: [`4adeee6732a1`](https://github.com/affaan-m/ECC/commit/4adeee6732a12d1540f49a4d50a38ce8c97f9a53) — 328 directories under `skills/` and 49 in the dedicated [Codex mirror](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/.agents/skills) at the time of review.
- Catalog selections were checked against each skill's `SKILL.md` description, not inferred only from directory names. Use the pinned official upstream links below when reviewing a skill.
- **Codex mirror:** Yes = a same-named directory was present in the observed `.agents/skills/` mirror. Review = selected from canonical `skills/` but not found in that mirror; check actual Codex compatibility and dependencies before adopting. A mirror match is not itself a security approval.
- Read and review full skill files, referenced resources/scripts, permissions, dependencies and license/attribution before copying anything; pin an approved revision. Do not execute third-party setup scripts, configure hooks/agents/MCP services, or install packages as a side effect of reviewing this list. A skill is guidance, not a replacement for project instructions, code tests or owner release approval.
- Select only task-relevant skills. No full ECC bulk installation is required. The initial `apps/web/` scaffold now exists. The P1, P2 and conditional selections remain recommendations.

## Recommendation

Use **12 foundation skills** first and activate the remaining **14 feature/release skills** only at the relevant milestone (26 recommended across the entire project). Conditional extras are not required by default.

## P0 — Foundation (12 core skills)

The user approved this set for the landing-page rebuild. Each reviewed skill has a concise project-specific `SKILL.md` under [`.agents/skills/`](../.agents/skills/) with pinned upstream source attribution and safe guidance. Five use the reviewed Codex mirror and seven adapt the canonical source. See [ECC license](ECC_LICENSE.md) and repository [AGENTS.md](../AGENTS.md). These are local adaptations, not unmodified upstream distributions; no third-party scripts or runtime extensions were enabled.

| ECC skill (pinned source) | When | Intended use for DIL | Codex mirror |
| --- | --- | --- | --- |
| [`coding-standards`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/coding-standards) | M1 onward | Shared readability, naming, immutability and code-review baseline. | Yes |
| [`typescript-patterns`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/typescript-patterns) | M1 onward | Strict TS, explicit types, narrowing, validation and module boundaries. | Review |
| [`frontend-patterns`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/frontend-patterns) | M1–M3 | Core React/Next.js architecture, data fetching, forms and responsive components. | Yes |
| [`frontend-design-direction`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/frontend-design-direction) | M1–M2 | Original visual direction; intentional layout, typography, and interface character. | Review |
| [`design-system`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/design-system) | M1 | Extract useful brand heritage, define color/type/spacing tokens and audit components. | Review |
| [`frontend-a11y`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/frontend-a11y) | M1–M3 | Semantic components, keyboard/focus behavior, accessible forms and menus. | Review |
| [`seo`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/seo) | M1–M5 | SEO architecture from the first route: metadata, rendered content, canonical URLs, internal links, sitemap, structured data. | Review |
| [`architecture-decision-records`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/architecture-decision-records) | M1 onward | Record important decisions and alternatives (runtime, auth, hosting, backend boundaries). | Review |
| [`git-workflow`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/git-workflow) | M1 onward | Focused topic branches, readable commits and review flow; preserve existing main and feature branches. | Review |
| [`tdd-workflow`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/tdd-workflow) | M1 onward | Develop against verifiable requirements, regression tests, and appropriate coverage. | Yes |
| [`security-review`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/security-review) | M1–M5 | Threat model, secure inputs, auth, secrets, APIs and sensitive workflow review. | Yes |
| [`verification-loop`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/verification-loop) | M1 onward | Build, lint, type checks, tests, security and diff evidence before declaring work complete. | Yes |

## P1 — Feature development (8 skills; activate by task)

| ECC skill (pinned source) | When | Intended use for DIL | Codex mirror |
| --- | --- | --- | --- |
| [`react-patterns`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/react-patterns) | M1–M3 | Server/client component boundaries, hooks, Suspense and error boundaries; use for detailed React concerns. | Review |
| [`make-interfaces-feel-better`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/make-interfaces-feel-better) | M2 | Refine typography, whitespace, hit areas, states and micro-interactions. | Review |
| [`brand-voice`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/brand-voice) | M2–M3 | Ground site copy in approved company materials, rather than generic claims. | Yes |
| [`api-design`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/api-design) | M3–M4 | Consistent REST endpoints, status/error contracts, pagination and rate limiting. | Yes |
| [`backend-patterns`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/backend-patterns) | M3–M4 | Node/Next server architecture, integration and repository layers. | Yes |
| [`contract-first`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/contract-first) | M3–M4 | Machine-readable contract alignment if frontend and existing/replacement backend evolve independently. | Review |
| [`error-handling`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/error-handling) | M3–M4 | Typed failures, safe user messages, retry policy, timeouts and boundaries. | Review |
| [`react-testing`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/react-testing) | M1–M4 | Component and hook tests; mock real API requests, accessible behavior assertions. | Review |

## P2 — Verification and release (6 skills; stage gates)

| ECC skill (pinned source) | When | Intended use for DIL | Codex mirror |
| --- | --- | --- | --- |
| [`e2e-testing`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/e2e-testing) | M2–M5 | Playwright navigation, inquiry/careers flows, route and auth regression tests. | Yes |
| [`browser-qa`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/browser-qa) | M2–M5 | Staging/preview interaction, console, breakpoint, accessibility and visual regression checks. | Review |
| [`react-performance`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/react-performance) | M2–M5 | Reduce bundles and waterfalls, keep client components lean, review rendering and field/lab performance. | Review |
| [`accessibility`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/accessibility) | M5 | WCAG 2.2 AA evidence-based audit; complement frontend-a11y implementation checks. | Review |
| [`deployment-patterns`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/deployment-patterns) | M1 (CI), M5–M6 | CI, hosting runtime, health checks, rollback and controlled release. | Review |
| [`production-audit`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/production-audit) | M5–M6 | Local-evidence launch readiness; use actual staging results, not assumptions. | Review |

## Conditional extras — do not install by default

| ECC skill (pinned source) | When | Intended use for DIL | Codex mirror |
| --- | --- | --- | --- |
| [`nextjs-turbopack`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/nextjs-turbopack) | Only if Next.js 16+ selected | Specific Next.js tooling/caching and bundler troubleshooting. | Yes |
| [`motion-foundations`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/motion-foundations) | If motion/react adopted | SSR-safe motion tokens/springs and reduced-motion behavior; prerequisite for motion patterns. | Review |
| [`motion-patterns`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/motion-patterns) | If richer motion needed | Production-ready transitions and interactions building on motion-foundations. | Review |
| [`motion-advanced`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/motion-advanced) | Only specific advanced interaction | Complex gestures, SVG and imperative sequences; requires motion-foundations. | Review |
| [`postgres-patterns`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/postgres-patterns) | Only if PostgreSQL backend approved | Data modeling, indexing, query performance and database security. | Review |
| [`database-migrations`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/database-migrations) | Only if database changes approved | Safe migration, rollback, backfills and preservation of existing records. | Review |
| [`prisma-patterns`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/prisma-patterns) | Only if Prisma selected | Schema, queries, transactions and migration-specific concerns. | Review |
| [`dashboard-builder`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/dashboard-builder) | Only if separate observability dashboard required | Grafana/SigNoz monitoring; not the DIL product/admin dashboard. | Review |
| [`docker-patterns`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/docker-patterns) | If container hosting selected | Build/run containers via least privilege and reproducible environments. | Review |
| [`brand-discovery`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/brand-discovery) | If owner wants formal brand discovery | Founder/brand discovery interviews before a new positioning decision. | Yes |
| [`article-writing`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/article-writing) | When original Insights content ready | Credible guides and case-study narratives; use real sources. | Yes |
| [`living-docs-governance`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/living-docs-governance) | Once multiple milestones shipped | Keep README, hierarchy, memory and ADRs aligned with implementation. | Review |
| [`intent-driven-development`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/intent-driven-development) | Complex high-impact changes | Define constraints, invariants, acceptance criteria and verified scope. | Review |
| [`competitive-platform-analysis`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/competitive-platform-analysis) | New market research | Define competitor tiers/scope; use with benchmark-methodology and competitive-report-structure only for fresh scored research. | Yes |
| [`benchmark-methodology`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/benchmark-methodology) | New scored benchmark | Evidence-based comparison model after competitor scoping; no fake scores. | Yes |
| [`competitive-report-structure`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/competitive-report-structure) | New scored benchmark | Synthesize verified competitor profile cards into recommendations. | Yes |
| [`web-perimeter-owasp-2025-audit`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/web-perimeter-owasp-2025-audit) | Authorized release perimeter audit | Passive edge/header/crawler findings only; not proof of complete application security. Use approved targets and scope. | Review |
| [`skill-host-compat`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/skill-host-compat) | Before copying/adapting upstream skills | Host compatibility checks of reviewed files and frontmatter; no automatic trust or execution. | Yes |
| [`documentation-lookup`](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/documentation-lookup) | Only with approved Context7 integration | Use if Context7 MCP is available; otherwise official docs directly. | Yes |

## Phase-specific activation

| Milestone | Typical selection (not every skill for every turn) |
| --- | --- |
| M1 Foundation | coding-standards, typescript-patterns, frontend-patterns, design-system, frontend-design-direction, frontend-a11y, seo, architecture-decision-records, git-workflow, tdd-workflow, security-review, verification-loop |
| M2 Core marketing | frontend-patterns, react-patterns for Server/Client Components, design-system, make-interfaces-feel-better, brand-voice, frontend-a11y, seo, react-performance, react-testing, e2e-testing |
| M3 Contact/careers/content | api-design, backend-patterns, security-review, error-handling, contract-first as needed, react-testing, e2e-testing; article-writing only with approved content |
| M4 Secure operations | security-review, api-design, backend-patterns, contract-first, error-handling, TDD and verification; database skills only when data migrations approved |
| M5/M6 QA/release | browser-qa, e2e-testing, react-performance, accessibility, seo, deployment-patterns, production-audit, verification-loop |

## Deliberate exclusions

- `taste` and `taste-application`: ECC's versions concern video creative direction/production, not general website UI design. Do not confuse them with unrelated frontend skills.
- `security-scan`: scans Claude Code configuration, not DIL application security. Use security-review plus actual app verification instead.
- `dashboard-builder`: monitoring dashboard, not a general-purpose admin UX implementation skill (conditional for observability only).
- `delivery-gate`: Claude Code Stop hook, not a generic Codex CI requirement. Use verification-loop and project-controlled CI.
- `vite-patterns`: only for maintenance of the old Vite app; our planned rebuild is Next.js.
- Android/iOS/Flutter, blockchain token-specific, unrelated agent, compliance, marketing automation and backend-language skills are not required for this website unless scope changes.
- Do not interpret research/skill recommendations as automatic authority for live API calls, external data sharing, deployments or installs.

## Adoption process

1. Confirm desired first-phase list, then review full official files at the pinned revision (including referenced paths and dependency/license requirements).
2. Prefer the official Codex-compatible source where available; adapt/review other candidates deliberately rather than copying a Claude-specific skill into a Codex config unchanged.
3. Only install/copy the approved skills, at project scope where possible; never store secrets or private operational details in this public repo.
4. Record installed versions, source paths and approval in PROJECT_MEMORY.md; test that selected skills are discoverable. Keep this recommendation distinct from an actual installed inventory.
5. Follow [PROJECT_HIERARCHY.md](PROJECT_HIERARCHY.md) and [../PROJECT_MEMORY.md](../PROJECT_MEMORY.md) during implementation, and update priority/selection as the stack is finalized.
