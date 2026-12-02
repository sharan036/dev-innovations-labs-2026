# ADR 0003 — Explicit local light/dark appearance

**Date:** 2026-12-02

**Status:** Accepted for development; not deployed.

## Context

The owner restored the original immersive landing from commit `d9496bd49559962a6ffeb348056110f906c06511` and requested light mode only. Preserve the restored layout, content, original visual scene, brand assets and motion.

## Decision

Keep dark as the initial appearance. Add a keyboard-operable header toggle with a stable accessible name, pressed state and visible focus. Save the explicit choice in local storage and synchronize it across tabs. A small pre-paint script initializes the root theme attribute; if storage is unavailable, keep dark initially and allow selection for the current page. Scope daylight colors to that root attribute and reuse existing design tokens. Update Three.js palette in place, including paused scenes, and recolor existing decorative SVGs for the static fallback. Do not alter the scene's geometry, motion, portfolio images, typography, section structure or dependencies.

## Alternatives

- A redesigned light landing: rejected because the owner requested appearance only.
- Automatic OS-based appearance: rejected to preserve the restored dark default unless intentionally switched.
- Additional theme library or remote assets: unnecessary for two local palettes.

## Consequences

The choice is browser-local, not linked to an account. An existing explicit preference is retained. Test both palettes, persistence, blocked storage, responsive geometry and progressive WebGL enhancement. Full device-specific accessibility and performance review remains a release responsibility.
