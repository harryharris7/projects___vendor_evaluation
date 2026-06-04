---
id: STORY-025
epic: EPIC-03
feature: FEAT-08
title: Authenticate vendor via magic link
status: draft
priority: must-have
estimate: m
depends_on: [STORY-024]
---

## User story

As a **Vendor Authorized Representative**, I want to **authenticate by clicking my magic link**, so that **I receive a session token scoped to my vendor and project and can access my portal**.

## Context

Magic link authentication is a token exchange: vendor presents the link token, system validates it, and returns a short-lived vendor session JWT. The vendor JWT scopes all subsequent API calls to that vendor's project.

## Acceptance criteria

- [ ] AC1: POST /vendor-portal/authenticate with a valid token returns a vendor session JWT.
- [ ] AC2: The vendor JWT contains projectId, vendorId, and expiry.
- [ ] AC3: An expired magic link token returns 401.
- [ ] AC4: A tampered or invalid token returns 401.
- [ ] AC5: A valid token exchange succeeds even on repeated use within the expiry window.

## Governance and business rules

- Vendor session is scoped to one vendor and one project — no wider access.
- **Audit:** Vendor authentication event logged with vendor ID, project ID, IP address (if available), and timestamp.

## Out of scope for this story

- Vendor portal UI (EPIC-10).

## Test notes

Test expired token — 401. Test tampered token — 401. Test valid token — vendor JWT with correct claims.
