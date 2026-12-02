# ADR 0005 — Keep marketing on one homepage

**Date:** 2026-12-02

**Status:** Accepted

## Context

The existing landing page already presents services, work, products, process, about and contact. The owner explicitly rejected the seven additional service pages as unnecessary duplication. This supersedes ADR 0004.

## Decision

- Keep the marketing website on `/`, with its established section anchors, layout, content, logo, light/dark appearance and scroll-aware header.
- Remove the service directory and six generated detail pages and their supporting page-only code. Restore the pre-service landing implementation.
- Use temporary redirects for the former service URLs to `/#services` so bookmarks and existing links do not become broken pages. Unknown detail slugs still return 404. Redirects do not create new pages or sitemap entries.
- Do not create duplicate work, products, about, process or contact pages. New routes require owner approval and genuinely distinct functionality, legal obligations or substantial original content.
- Preserve the legacy app and history; no new dependencies or production deployment. Preview remains noindex; the index-enabled sitemap contains only the homepage.

## Consequences

One marketing page is easier to maintain and keeps visitor navigation consistent. Dedicated capability SEO pages are deliberately not pursued. Future inquiry improvements belong in the existing contact section unless a distinct route is approved. Check legacy URL compatibility and approved scope (including cybersecurity and data analytics) before production cutover; generic preview redirects are not a completed migration.
