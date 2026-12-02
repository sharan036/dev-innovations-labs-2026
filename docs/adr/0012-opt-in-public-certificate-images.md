# ADR 0012 — Opt-in public verification image preview

- Status: Accepted (implemented candidate; gated pending IAM/privacy and live acceptance)
- Date: 2026-12-03

## Context

The owner wants the actual certificate PNG on the existing public verification URL, including after switching from Drive to HeartFelt Cloud Storage. ADR 0008 and 0011 deliberately keep archive files and recipient registry fields private. Images can themselves contain recipient details.

## Decision

Preserve registered IDs, metadata-only registry results, PNG/PDF downloads, and the create-only private archive. Add administrator-controlled publish/hide metadata on the exact archived object, guarded by the existing allowlist and TOTP. Require deliberate recipient-permission confirmation in the UI. Never implicitly publish existing archive files or import Drive data. Add a server-only capability flag (off by default), fixed public image endpoint and same-origin proxy. Both cap image bytes; the backend checks the registered ID, publication and generation, then rechecks metadata after the read. Serve no-store/noindex PNG only; no direct/signed GCS link. Missing image does not mean invalid certificate. Hide changes metadata only, not certificate bytes or registry.

## Alternatives and tradeoffs

Public bucket/Firebase download tokens expose files outside the verifier and complicate revocation; rejected. Direct Drive sharing requires access to private legacy files; rejected. Metadata opt-in requires additional narrowly scoped get/update IAM on the existing prefix, a privacy review, and owner acceptance. Hiding cannot recall already copied images. Backend in-memory caps are not a distributed edge abuse solution; verify rate limiting and storage bandwidth costs before production.

## Acceptance

Synthetic automated tests cover the valid image, missing/hidden artwork, malformed IDs, global gate and no TOTP, bounded media and change during read. Owner must verify actual IAM/rules, recipient permission, live publish/hide readback and coordinated deployment. No existing objects changed by implementation.

Owner's bucket readback: HeartFelt is a separate project; uniform bucket-level access is false, public access prevention is inherited, location ASIA-SOUTH1. Do not migrate ACLs or apply the conditional bucket policy until dependent applications and effective access have been reviewed. Keep the archive and publication gates off; no alternative destination chosen yet.

**Follow-up:** the owner chose and created the separate dedicated certificate bucket in `beermuggame-e46d3`; the previous HeartFelt destination is superseded. See ADR 0013.
