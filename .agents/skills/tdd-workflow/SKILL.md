---
name: tdd-workflow
description: Use tests-first and regression coverage for new DIL behavior or fixes.
---

# Tdd Workflow — DIL project adaptation

Adapted from [ECC / tdd-workflow](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/.agents/skills/tdd-workflow) (MIT; see [ECC notice](../../../docs/ECC_LICENSE.md)). Project-local, instructions-only adaptation. No upstream scripts, hooks, external providers or credentials are required.

- Write a failing behavioral test or reproduction before new functionality when practical; prove the failure is relevant.
- Implement the smallest working change, re-run tests, then refactor; cover valid, invalid and edge states where relevant.
- Pure content/logic: Node test runner; navigation/rendering: Playwright against local/CI app. Mock external mutations.
- Report actual coverage and test counts; target 80%+ for testable logic, do not misrepresent unmeasured component/UI coverage.
