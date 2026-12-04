# ADR 0015: Optional private résumé storage with scan-before-write

- Date: 2026-12-04
- Status: Candidate (gated)

## Context

The approved v2 hiring notice prohibits résumé attachments until isolated storage, scanning and retention have been approved. The owner now requests upload support. Existing Sheets columns and certificate workflows must remain stable.

## Decision

Use a separate v3 hiring path with an optional single PDF (2 MiB maximum), fail-closed private malware scanning, a dedicated private Cloud Storage bucket and an opaque object reference in existing F. Keep contact and legacy hiring contracts intact. Both upload flags default off; approve the scanner, IAM, abuse controls and v3 retention procedure before activation.

## Alternatives

Do not embed documents in Sheets, email attachments, expose public URLs, reuse the certificate bucket, collect unscanned files, or enable a file input before backend safeguards are ready.

## Consequences

A scan dependency adds latency and operating cost. Scan failures reject attachments; a no-file application remains possible. Storage and Sheets are not transactional, so ambiguous writes require restricted reconciliation rather than unsafe automatic deletion. Actual scanner operation, effective access and representative workload remain release gates. See [release checklist](../RESUME_UPLOADS.md).
