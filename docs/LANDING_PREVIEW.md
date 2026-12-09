# DIL cinematic landing design candidate

Status: proposed, development-only review (2026-12-09 IST). Not an approved production cutover.

## Design

Exactly two marketing sections in this isolated candidate: a full-viewport staircase hero and an about section, no footer. Uses the supplied Targo layout measurements, Quantico 400/700, paper #F2F1F0, dark heading #2b3033, body #6b6f72, cyan #15BCDF (hover #3fd0ef, border #0fa3c2), chamfered calls to action, 700px mobile breakpoint and the two supplied video URLs. The official DIL logo and original company-specific about copy replace the example identity and QA claims. Existing contact and service anchors remain the CTA destinations. The mobile hamburger has a dark translucent backing for legibility, and motion can be paused; reduced-motion users opt in rather than autoplaying.

## Run locally

From this topic branch, using the pinned app lockfile and supported Node:

```sh
cd apps/web
npm ci
npm run dev
```

Open http://localhost:3000/landing-preview. The current homepage remains at /. No global CSS or theme replacement, no new npm dependencies, no backend or Firebase Hosting changes. The route is noindex and unavailable in production unless DIL_LANDING_PREVIEW=true is explicitly set for the runtime. That flag is not authentication; do not enable it on the public production service. The normal sitemap is unchanged.

## Verification and release gate

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
DIL_LANDING_PREVIEW=true npm run test:e2e -- landing-preview.spec.ts
```

The managed runner removes its run-owned artifacts. The default test asserts the production route is unavailable; the opt-in tests check two sections, destinations, noindex, mobile navigation, overflow and motion preferences. Third-party media requests are blocked in the browser tests. Build, browser results, real video playback, font rendering and visual comparison have not yet been verified in the authoring environment. Inspect the preview at 1440×900, 1280×720, 700px and 375×812, and check keyboard focus and playback fallback.

The supplied third-party video assets are used only for preview; verify commercial usage permission, availability, privacy and file size before launch. Prefer licensed self-hosted optimized video/poster and local Quantico files before production. Exact cyan heading color on the pale background is intentionally preserved from the brief; it needs contrast review and potentially a darker accessible variant before release.

Replacing / with only two sections would remove the current portfolio, products, hiring/contact forms and footer access. Do not replace the live homepage or change legal, admin, verification, resume gates, monitoring, or deployment configuration without explicit approval and a migration plan for those functions. No production data or services modified by this design candidate.
