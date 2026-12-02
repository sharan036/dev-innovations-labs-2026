# ADR 0002 — Progressively enhanced particle hero

**Date:** 2026-12-02

**Status:** Accepted for the development landing page; not deployed.

## Context

The Saltmere reference uses an atmospheric environment and interactive particle art. DIL needs an original, branded implementation that remains accessible on devices without WebGL and that does not require a paid template license.

## Decision

Use a lazy-loaded, pinned Three.js renderer in an isolated client component with deterministic original procedural art. Keep the content and navigation server-rendered. Deliver reproducible SVG scenery and a static particle illustration first; initialize the renderer only when motion is allowed (or explicitly opted in). Provide keyboard-operable manual rotation and play/pause, support context loss, limit pixel ratio and draw rate, stop draws while offscreen/hidden, and dispose resources on unmount. No gated template source or assets are used.

## Alternatives

- CSS-only illustration: lighter, but does not provide genuine 3D geometry manipulation.
- Copy the Saltmere Pro package: rejected; not authorized and would not be an original DIL implementation.
- Always-on WebGL: rejected because it risks blocking the experience on low-power and reduced-motion devices.

## Consequences

The lazy renderer increases optional client payload and needs physical-device performance and accessibility auditing before production release. The static SVG fallback preserves content and control functionality independent of WebGL. Browser smoke tests cover both paths, including an explicitly required WebGL run in the local software-rendered test environment.
