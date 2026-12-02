---
name: typescript-patterns
description: Apply strict TypeScript techniques when writing or reviewing DIL TypeScript.
---

# Typescript Patterns — DIL project adaptation

Adapted from [ECC / typescript-patterns](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/typescript-patterns) (MIT; see [ECC notice](../../../docs/ECC_LICENSE.md)). Project-local, instructions-only adaptation. No upstream scripts, hooks, external providers or credentials are required.

- Keep strict/noUncheckedIndexedAccess enabled; use inference for locals and explicit types for boundaries.
- Model static records using readonly values and satisfies; prefer discriminated unions for real state machines.
- Validate untrusted values at the server boundary. Never silence a real type error with any or unsafe assertion.
- Keep modules small and one-way; use imports by purpose and run the full type check.
