# ADR 0004 — Static capability routes and shared marketing chrome

**Date:** 2026-12-02

**Status:** Superseded by [ADR 0005](0005-single-page-marketing.md); never deployed.

## Context

M2 begins with service discovery. The landing already presents six approved capability summaries. Its anchor navigation, motion and appearance must remain usable; service detail pages need their own meaningful URLs, metadata, body content and contact actions.

## Decision

- Build one statically rendered directory at `/services` and one finite App Router detail template at `/services/[slug]`, generated for the six stable slugs in the shared typed capability registry. Unknown slugs return 404. Service details are a separately keyed typed collection with complete scope/use-case/FAQ data.
- Use a route-specific service layout with the shared header and footer; home navigation still targets home anchors while service pages link to the service directory and other home anchors. The shared contact section retains real email and WhatsApp links; no form or backend is created.
- Each page has distinct canonical metadata, social metadata and semantic heading structure. Indexing remains disabled by default; only the approved indexing flag includes these routes in sitemap output.
- Provide temporary 307 redirects for the four matching legacy query aliases. Do not redirect or advertise unconfirmed cybersecurity or data analytics scopes as new capabilities. The legacy Vite copy remains intact and the two unresolved aliases must have approved equivalent handling before cutover.

## Alternatives

- Add six independent handwritten page components: unnecessary duplication and greater risk of content, metadata and layout drift.
- Change the original homepage navigation to route links immediately: rejected to preserve the owner's approved scroll experience.
- Build a database/CMS now: premature for six static capability entries; defer publishing workflow and authorized integrations.

## Consequences

The new routes are prerendered, consistent and easy to extend. All detail copy describes possible scoped work, not guaranteed deliverables or results; owner review remains appropriate before release. The directory and details have no new package dependencies. The shared chrome and service registry provide a basis for the later work and product route milestones. The preview is not a production migration.
