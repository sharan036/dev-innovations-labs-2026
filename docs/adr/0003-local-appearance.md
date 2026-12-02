# ADR 0003 — Local appearance preferences and a progressive daylight scene

- Date: 2026-12-02 IST
- Status: Accepted for the development landing page

## Context

The owner requested light mode in addition to dark and a cinematic, chapter-based visual direction inspired by Kage. The website is a static Next.js landing page with an isolated client-side Three.js illustration and authentic project imagery.

## Decision

CSS semantic dark/light tokens share the brand cyan and existing layout. The root uses a static first-party head script to resolve local storage or the OS appearance before first paint, with a dark fallback. A 44px accessible header button selects either mode. The preference stays local to the browser, follows system changes until explicit selection, and synchronizes across open tabs. The exposed root attribute is also observed by the isolated illustration, changing its particle palette/blending and material colors without remounting or resetting the motion state. Decorative fallback SVGs adapt via CSS; screenshots and logo are not recolored. Keep the page SSR-safe and usable with no WebGL or reduced motion.

Kage's public preview informs the editorial rhythm and chapter navigation only; our digital atrium, typography, branding, content, controls and implementation remain original. No ThreeUI packages or asset downloads are required.

## Alternatives and trade-offs

- A dependency such as next-themes would work, but the two-state local preference is small enough to own and verify without a new package.
- Cookie/server-side or account-synchronized preference would complicate the static app and require unnecessary data collection. The local choice is per browser; blocked storage preserves only the current session.
- CSS-only preference cannot persist a deliberate manual selection. The minimal pre-paint script intentionally updates the root before hydration; the HTML root narrowly suppresses that expected attribute difference.
- Reinitializing the WebGL canvas on theme change would lose state and consume resources. Update materials in place instead.

No deployment or backend change is authorized.
