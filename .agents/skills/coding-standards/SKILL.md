---
name: coding-standards
description: Apply DIL coding standards when implementing, refactoring or reviewing any project code.
---

# Coding Standards — DIL project adaptation

Adapted from [ECC / coding-standards](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/.agents/skills/coding-standards) (MIT; see [ECC notice](../../../docs/ECC_LICENSE.md)). Project-local, instructions-only adaptation. No upstream scripts, hooks, external providers or credentials are required.

- Use readable names, small single-purpose modules, immutable updates and early returns.
- Reuse established components and types; avoid new abstractions until proven useful.
- In apps/web separate app routes, components, typed content and server boundaries. Keep legacy root intact.
- Add user-visible tests for behavior and use semantic names. Review every changed file before committing.
