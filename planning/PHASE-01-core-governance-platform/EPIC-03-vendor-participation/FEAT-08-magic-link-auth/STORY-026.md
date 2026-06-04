---
id: STORY-026
epic: EPIC-03
feature: FEAT-08
title: Enforce magic link expiry and vendor session scope
status: draft
priority: must-have
estimate: s
depends_on: [STORY-025]
---

## User story

As the **system**, I want to **reject expired magic links and vendor session tokens, and block vendor requests outside their project-vendor scope**, so that **vendor access is always time-bounded and scoped**.

## Context

The NFR states: "Magic links must expire automatically. Access scope must be vendor- and project-specific." A vendor who holds an expired session must be forced to re-authenticate via a new magic link.

## Acceptance criteria

- [ ] AC1: Vendor API calls with an expired session JWT return 401.
- [ ] AC2: Vendor API calls with a valid JWT but mismatched vendorId/projectId in the path return 403.
- [ ] AC3: Expired magic link tokens return 401 at authentication time.
- [ ] AC4: Session JWT expiry is shorter than magic link expiry (e.g., 4h session vs 30-day invitation link).

## Governance and business rules

- All vendor API routes must validate both JWT expiry and scope.
- **Audit:** Expired or out-of-scope access attempts logged as security events.

## Out of scope for this story

- Magic link revocation on new link generation (STORY-024).

## Test notes

Manually expire a session JWT — verify 401. Craft a JWT with wrong vendorId — verify 403.
