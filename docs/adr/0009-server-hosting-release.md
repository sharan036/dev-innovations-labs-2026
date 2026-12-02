# ADR 0009 — Standalone server and isolated hosting preview

**Date:** 2026-12-02 • **Status:** Proposed deployment route; packaging implemented, cloud acceptance pending.

The rebuilt app requires a server for runtime feature gates, authenticated operations and same-origin submission routes. The existing root Vite app and static Hosting configuration must remain intact until approved cutover.

Prepare an optional Node 22 standalone container and a separate Firebase Hosting rewrite configuration, pointing to a new Cloud Run service rather than the existing backend function. Build without local environment files, run as non-root, default to noindex and disabled operations/submissions, and configure public Firebase web-app values at runtime. Keep the legacy hosting config unchanged. Firebase Hosting preview channels can exercise the server and preserve the production domain/QR paths after a separately approved release. Pin the container revision to the Hosting release for rollback.

Alternatives include Firebase App Hosting or any Next.js-compatible runtime; do not select a paid service or modify hosting/DNS without owner review. A static export cannot provide the required server routes. The candidate container must be tested in the target runtime, including proxy forwarding, cache headers, auth origin, legacy links and rollback. Existing public backend routes are not deactivated by this candidate.
