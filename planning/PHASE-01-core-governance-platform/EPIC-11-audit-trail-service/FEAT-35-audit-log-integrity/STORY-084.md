---
id: STORY-084
epic: EPIC-11
feature: FEAT-35
title: Restrict audit log to read-only administrator access
status: draft
priority: must-have
estimate: s
depends_on: [STORY-083]
---

## User story

As the **system**, I want to **provide read-only access to audit logs for administrators only**, so that **audit data is accessible for compliance review without risk of modification**.

## Context

The BRD states audit logs must be "Read-only to administrators." No PUT, PATCH, or DELETE endpoints should exist for audit logs.

## Acceptance criteria

- [ ] AC1: GET /audit-log returns paginated audit events.
- [ ] AC2: Audit log endpoint is accessible only to SYSTEM_ADMIN or authorized audit roles.
- [ ] AC3: No PUT, PATCH, or DELETE endpoints exist for audit logs.
- [ ] AC4: Audit log queries support filtering by: entityType, entityId, userId, dateRange.
- [ ] AC5: Non-admin roles receive 403 when accessing audit endpoints.

## Governance and business rules

- "Read-only to administrators."
- **Audit:** Audit log reads by administrators are themselves logged.

## Out of scope for this story

- Audit report export (STORY-078 — that generates a formatted report).

## Test notes

Verify 403 for evaluator role. Verify SYSTEM_ADMIN can query. Verify no DELETE endpoint exists in the controller.
