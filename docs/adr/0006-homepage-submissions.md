# ADR 0006 — Homepage inquiries and hiring via existing backend

**Date:** 2026-12-02 (IST)

**Status:** Accepted for development; production writes await verification.

## Context

The owner approved hiring and contact/inquiry functionality on the single homepage and requested reuse of existing hiring sheet data. The legacy Vite site defines ten role IDs and sends a JSON contact payload to `/contactus` and a multipart application to `/hiring` on the existing Cloud Run service. Its backend and actual spreadsheet mapping are not available in this repository.

## Decision

- Keep the original marketing page, add `#hiring` and enhance `#contact`. Redirect the old `/careers` URL to the anchor. Use original role IDs/title/location, presented as interests until active vacancies are confirmed; omit unverified benefits.
- Use server-only adapters to the same legacy endpoints and schemas. No new sheet/tab, direct Sheets write, schema modification, database or credentials. Backend owns routing/records; the same hiring-tab mapping must be confirmed there. Contact uses its own original API contract rather than guessing its destination tab.
- Validate origin, actual body size, required fields, consent, role and PDF type/extension/signature/size; cap per-instance requests, time out upstream calls and never auto-retry mutations. Present clear honest results and preserve input on errors. Resume upload is optional PDF-only (2 MiB); signature checks are not malware scanning.
- Keep preview writes disabled by default (`DIL_SUBMISSIONS_ENABLED=false`). Tests use mocks, not the live sheet. The forms are initially disabled and fail closed unless the no-store runtime status endpoint explicitly confirms forwarding is enabled. The API retains its independent gate. The status response is not evidence of backend or spreadsheet connectivity. Only enable after backend and privacy review, including sheet RAW cell writes, actual configured destination tab, authorization, abuse controls, upload scanning/storage/access/retention and staging acceptance. Retain email/WhatsApp alternatives.

## Alternatives

Direct browser API calls/Sheets API or a new spreadsheet were rejected: they expose integration details, risk inconsistent records and duplicate the existing system. A new database is unnecessary for the approved scope. A server proxy preserves the legacy contracts while adding bounded validation and honest failure behavior.

## Consequences

Local/mock functionality is testable now; the 2xx upstream contract is reused but actual spreadsheet delivery remains unverified. The runtime needs Node.js and the approved environment flag, strong distributed abuse prevention and a confirmed private backend. No production deployment or data migration.

## Release review

See [integration and privacy release review](../SUBMISSION_PRIVACY_REVIEW.md) for test scope, privacy gates and actual-sheet staging acceptance.

### Contract hardening follow-up — 2026-12-03 IST

The website adapter accepts only declared text fields and validates the established backend's route-specific HTTP 200 write acknowledgement with a bounded streamed comparison. Unexpected acknowledgements remain unconfirmed (no blind retries). This preserves the existing JSON/multipart payload and legacy backend routing; it adds no storage, identity or dependency. The final privacy, consent, abuse and idempotency gates remain open. See [production hardening plan](../PRIVACY_SECURITY_HARDENING.md).
