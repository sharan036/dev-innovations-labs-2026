---
name: frontend-a11y
description: Build or audit accessible React/Next.js interfaces, forms, menus and navigation in DIL.
---

# Frontend A11Y — DIL project adaptation

Adapted from [ECC / frontend-a11y](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/frontend-a11y) (MIT; see [ECC notice](../../../docs/ECC_LICENSE.md)). Project-local, instructions-only adaptation. No upstream scripts, hooks, external providers or credentials are required.

- Prefer semantic headings, nav/main/footer, native links/buttons and explicit labels for forms.
- For a menu toggle use aria-expanded and aria-controls; handle Escape, return focus and close on choice.
- Provide visible focus, keyboard order, skip link, descriptive image alternatives and aria-hidden decorative visuals.
- Make tap targets adequately sized, respect reduced motion, verify contrast and avoid color-only meaning.
- Report automated/manual evidence, not unsupported compliance claims.
