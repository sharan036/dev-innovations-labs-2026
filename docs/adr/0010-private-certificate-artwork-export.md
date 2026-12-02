# ADR 0010 — Certificate artwork and explicit Google Drive export

**Date:** 2026-12-03 (IST) • **Status:** Implemented candidate, live Drive consent and upload pending owner configuration and acceptance.

## Context

The owner requested the legacy template → QR → download workflow and Google Drive upload. Legacy PNG/PDF composition existed, but the upload button targeted a placeholder GCS URL. Our rebuilt portal already registers real certificate IDs, uses managed Firebase TOTP and provides local PNG export.

## Decision

- Maintain the existing secure backend and managed administrator flow. Existing registered certificates are selectable for re-export; no duplicate issuance or change to the Sheets schema.
- Compose the QR onto a bounded PNG/JPEG template in browser memory, preview at responsive sizes, and offer original-resolution PNG plus a one-page aspect-ratio-preserving PDF. Lazy-load the pinned PDF encoder. Revoke local preview object URLs on replacement/unmount; don't persist artwork or tokens.
- Optional consenting administrator uploads the resulting PNG directly to their selected Google Drive account. A separate Google Identity Services OAuth token client uses `drive.file`, not full Drive access. Confirm the existing Firebase TOTP session before any transfer. No server-side Drive token, client secret, service account key, automatic sharing or public permission change. Use the Drive API resumable create endpoint, validate the returned upload URL and file acknowledgement, make no automatic mutation retries, and display a private file link only after confirmation.
- Keep disabled-by-default `DIL_CERTIFICATE_DRIVE_ENABLED` plus public `GOOGLE_DRIVE_WEB_CLIENT_ID`. Use an owner-approved new OAuth web client, exact origins, least scopes and explicit consent; do not change existing Firebase sign-in configuration.

## Alternatives and consequences

A service account cannot own files in a personal My Drive and would require a Shared Drive or delegated user OAuth plus server-side tokens, file limits and retention rules. Explicit browser OAuth avoids extra backend storage and keeps the archive in the operator's selected account. The selected Drive account and its own sharing/retention settings are the owner's responsibility. Review consent, recipient artwork retention/access, approved account and privacy notice before using real records. Test with synthetic artwork first; no real Google requests in unit or fixture tests. Keep `/verify/[certId]` compatible and never expose recipient details on public verification.
