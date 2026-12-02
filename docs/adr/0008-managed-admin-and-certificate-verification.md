# ADR 0008 — Managed administrator authentication and certificate routes

**Date:** 2026-12-02 • **Status:** Implemented candidate; cloud configuration and acceptance pending.

## Context

The owner confirmed the existing authenticator and certificate administration features are required. Keep the legacy application and certificate IDs/links intact during a coordinated rollout. Private operations must use real server authorization, not client-side flags.

## Decision

- Rebuilt portal `/admin-login` uses Firebase Google sign-in, managed TOTP enrollment/challenge, in-memory authentication persistence and the secure backend's allowlisted UID and MFA checks. Legacy admin paths redirect into the portal. No real administrator credentials or UIDs in this repository.
- A same-origin, no-store proxy forwards only fixed operations to the existing backend. It requires the managed secure-session contract before private data operations and forwards signed ID tokens; the backend must verify every request. Both public and private features are independently disabled by default.
- Keep `/verify/[certId]` QR URLs and add `/verify` lookup. Only minimal certificate status/course/date/id are shown publicly, with network failure distinct from invalid certificates. The private portal can list records, issue a server-registered ID, produce a local QR and optionally overlay it on a local image template. No template upload or private data persisted by the website.
- Firebase Authentication with Identity Platform is required for managed TOTP; review cloud requirements and any pricing before enabling. Only the owner can authorize configuration, approved UID grants, existing credential rotation, secure-runtime IAM, data acceptance and deployment.

## Alternatives

Retaining legacy auth is rejected. A custom OTP store and session protocol increases risk and operational overhead. Managed TOTP avoids a new custom secret store, and separate feature flags allow safe preview and coordinated rollout.

## Consequences and acceptance

Real authentication enrollment, revocation, account isolation, authorized issuance/readback, existing QR verification, abuse controls and final privacy review require approved staging/production checks. Preview tests use synthetic responses only. No live services or records are changed here.

## Presentation follow-up (2026-12-02)

The owner requested visual alignment before live testing. Use a shared branded sticky utility shell for the existing functional routes, step-based credential access, and a responsive split certificate workspace with local record search. Keep the controller responsible for real Firebase authentication/MFA and server operations; pure presentation components render synthetic states only within tests. Preserve all noindex, no-store, feature-gate and authorization boundaries. Add only the public verification link to the marketing footer. No deployment or real identity/certificate mutation in this UI follow-up.
