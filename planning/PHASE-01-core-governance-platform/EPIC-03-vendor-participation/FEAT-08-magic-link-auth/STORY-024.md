---
id: STORY-024
epic: EPIC-03
feature: FEAT-08
title: Generate magic link for invited vendor
status: draft
priority: must-have
estimate: m
depends_on: [STORY-007]
---

## User story

As an **authorized internal user**, I want to **generate a cryptographically secure time-bound magic link for an invited vendor**, so that **the vendor can access their project-specific portal without a system-wide account**.

## Context

The BRD states vendors must never have system-wide accounts. Access is exclusively via secure, time-bound, project-and-vendor-scoped magic links. Links must be cryptographically secure and expire automatically.

## Acceptance criteria

- [ ] AC1: POST /projects/{id}/vendors/{vendorId}/magic-link generates a signed, time-bound token and returns the access URL.
- [ ] AC2: The token encodes projectId and vendorId scope only.
- [ ] AC3: Token is cryptographically signed (not guessable or forgeable).
- [ ] AC4: Link expiry is configurable (default 30 days for invitation token).
- [ ] AC5: Only PROJECT_UPDATE permission users can generate magic links.
- [ ] AC6: Generating a new link invalidates the previous one.

## Governance and business rules

- Vendors never have system-wide accounts — magic link is the only access.
- **Audit:** Magic link generation logged with internal user identity, vendor ID, project ID, and expiry timestamp.

## Out of scope for this story

- Sending the link via email (Phase-2 automation).
- Vendor authentication using the link (STORY-025).

## Test notes

Verify token is signed JWT or equivalent. Verify scope fields in payload. Verify old link invalidated when new one generated.
