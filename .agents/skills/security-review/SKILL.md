---
name: security-review
description: Review DIL security for public pages, integration boundaries and future sensitive admin features.
---

# Security Review — DIL project adaptation

Adapted from [ECC / security-review](https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/.agents/skills/security-review) (MIT; see [ECC notice](../../../docs/ECC_LICENSE.md)). Project-local, instructions-only adaptation. No upstream scripts, hooks, external providers or credentials are required.

- Never copy legacy credentials or client-side auth into apps/web. No browser secrets and no real private records in tests, repo or docs.
- Validate untrusted inputs server-side, authorize every protected endpoint; use safe sessions/MFA, least privilege and rate limiting for future flows.
- Do not implement fake success or expose raw upstream errors. Use safe contact links until backend API contracts are authorized and verified.
- Inspect new code, dependency pins and ignore rules; scan the scoped diff. Use HTTPS for external links and safe headers.
- Legacy auth remains a separate release blocker. No live probes, deployments or data migrations without approval.
