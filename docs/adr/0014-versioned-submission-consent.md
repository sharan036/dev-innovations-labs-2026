# ADR 0014 — Versioned submission consent evidence

- Date: 2026-12-04 (IST)
- Status: Accepted and released 2026-12-04 IST; owner approved live schema, exact v2 notice and coordinated rollout. See [production acceptance](../PRIVACY_ACCEPTANCE.md).

## Context

The first website privacy candidate validates an affirmative checkbox, but does not send its version or persist evidence of the acknowledgment. The existing backend confirms one literal row before returning a receipt. Existing clients, historical data and certificate interfaces must remain compatible.

## Decision

Use a fixed version tied to the exact approved notice and consent language. Version `dil-website-v2` supersedes the unreleased v1 candidate after the owner approved optional phone/LinkedIn and adult-only hiring. The `consent-v1` URL identifies the endpoint protocol, not the notice version. Omitted or blank optional hiring fields are stored as empty C/D cells, and nonblank fields retain validation. Only versioned hiring accepts omitted fields; legacy contracts remain unchanged. Reject missing/stale/duplicate versions and unchecked consent before forwarding. New website requests use separate versioned submission endpoints; the backend validates the exact version and affirmative assertion, derives purpose from the route and uses its existing server receipt time. Append evidence to the same row, leaving existing columns and legacy routes intact. Use a distinct success message only after the confirmed atomic row write; never fall back or retry an unconfirmed mutation. Keep the new backend endpoints disabled by default until separate schema and rollout approval.

Store only the version, route purpose, affirmative caller assertion and nullable withdrawal time, not IP/user-agent or extra personal identifiers. No claim of authenticated identity or verified legal consent; legacy/direct traffic does not obtain this evidence automatically. Preserve the exact approved notice text/version through the source history; future substantive changes require a new version and coordinated release. Withdrawal is a restricted, verified manual rights workflow, not a public unauthenticated update API.

## Alternatives and trade-offs

A separate consent database or second spreadsheet append adds cross-write failure and additional access/storage concerns. Adding fields to an existing endpoint risks an older backend ignoring them while returning success. Versioned routes avoid that mismatch and preserve legacy clients, but old clients can still submit without evidence: do not imply universal consent coverage. Cross-instance abuse and durable duplicate handling remain separate work.

## Verification and rollout

Use mocks and isolated synthetic records. Verify the current schema has spare columns and no conflicting formulas, downstream integration, or header contract. Implement and approve the backend first, review exact versioned notice, operator rights workflow and legal retention, then activate and release the website. Rollback restores prior pinned website first before disabling versioned backend capability. Do not backfill historic consent, automatically delete records, or change production permissions in this candidate.
