---
name: verification-loop
description: Verify DIL implementation after feature changes and before reporting or committing.
---

# Verification Loop — DIL project adaptation

Adapted from [ECC / verification-loop](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/.agents/skills/verification-loop) (MIT; see [ECC notice](../../../docs/ECC_LICENSE.md)). Project-local, instructions-only adaptation. No upstream scripts, hooks, external providers or credentials are required.

- Run build, strict typecheck, lint, unit tests with coverage and relevant browser/E2E checks; diagnose failures and re-run.
- Review git diff for security, unintended changes, broken paths and generated files. Scope scans to apps/web rather than printing legacy secrets.
- Report actual pass/fail, tests total, coverage scope, viewports, untested issues and separate target acceptance.
- Local checks do not prove production readiness. Production remains unchanged until explicit release approval.
