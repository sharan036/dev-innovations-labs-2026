# ADR 0007 — Preserve legacy legal and work URLs

**Date:** 2026-12-02 (IST)

**Status:** Accepted for development; no production release.

## Context

M3 requires compatible legal URLs and disclosure for the contact/hiring forms. The legacy `/privacy-policy` and `/terms` documents describe BeerMug Filling, not the company website. The deprecated `/projects` and `/#projects` links lack equivalents in the rebuild. The legacy backend implementation and spreadsheet routing remain unavailable.

## Decision

- Restore the two existing mobile application legal routes, preserving the original rendered text, contact information, date and external links. Add only scoped document chrome; do not silently repurpose app policies or assert their present legal completeness.
- Provide a separate, noindex website data-use notice at `/legal/privacy`, based on the implemented form fields, theme local storage, planned forwarding and known limits. Both forms link to it in a new tab; footer distinguishes all documents. The notice is an interim disclosure, not an approved final privacy policy; backend retention, access and privacy arrangements must be verified before live submissions.
- Use per-document canonical/social metadata; preview remains noindex, and the indexing-enabled sitemap can include the homepage plus the two preserved app policies. The draft website notice stays excluded. This extends only the legal sitemap allowance in ADR 0005, not the single-page marketing decision.
- Redirect `/projects` temporarily to `/#work` and retain `/#projects` as an anchor at the existing work section. Do not add duplicate work pages, service categories or unverified job or product claims.

## Consequences

Existing app policy links and portfolio bookmarks work in the rebuild; the original marketing experience and backend gates remain intact. Legal scope and outstanding verification are explicit. Company-specific final legal copy, privacy processing/retention, actual submissions, certificates and admin remain release work.
