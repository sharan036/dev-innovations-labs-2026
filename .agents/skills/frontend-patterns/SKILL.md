---
name: frontend-patterns
description: Use React and Next.js App Router architecture for DIL web UI, routing, state or forms.
---

# Frontend Patterns — DIL project adaptation

Adapted from [ECC / frontend-patterns](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/.agents/skills/frontend-patterns) (MIT; see [ECC notice](../../../docs/ECC_LICENSE.md)). Project-local, instructions-only adaptation. No upstream scripts, hooks, external providers or credentials are required.

- Render static content with Server Components; use client components only when interaction requires browser APIs/state.
- Compose reusable sections; keep curated content in src/content and presentation in components.
- Use accessible controls, stable keys, responsive layouts and intentional loading/error handling for async states.
- Minimize dependencies, client JS and request waterfalls. Use framework image optimization and local fonts.
