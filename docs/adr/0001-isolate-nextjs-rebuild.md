# ADR-0001: Isolate website v2 in apps/web

**Date:** 2026-12-02
**Status:** Accepted (implementation baseline)

## Context

The user approved a fresh landing page and the twelve ECC foundation guidelines. The existing branch contains a Vite SPA and a legacy admin/auth prototype. Replacing it directly would risk existing public URLs, behavior and release continuity.

## Decision

Create a standalone Next.js App Router project with strict TypeScript, Tailwind, its own npm lockfile, local fonts and statically rendered marketing page in `apps/web`. Preserve the exact uploaded logo, approved existing portfolio assets, and company domain. Use existing public contact links rather than unverified form/API integrations. Default previews to noindex.

## Alternatives considered

- Overwrite the existing Vite root: fewer directories, but changes the old application prematurely and risks hosting/legacy URL regression.
- Add a static-only page to the legacy app: easy hosting, but no clean architecture boundary for future dynamic pages, server-side validation and secure admin.
- Choose a new backend now: not necessary for a marketing page; risks unauthorized data/hosting change.

## Consequences

Two independent builds until cutover; Next.js requires a supported Node runtime and later hosting choice. Future secure backend, legal page compatibility and production migration need separate validation and approval. The old app remains unchanged.
