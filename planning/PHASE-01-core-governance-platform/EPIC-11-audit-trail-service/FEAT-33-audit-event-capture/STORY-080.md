---
id: STORY-080
epic: EPIC-11
feature: FEAT-33
title: Capture state transition as immutable audit event
status: draft
priority: must-have
estimate: m
depends_on: []
---

## User story

As the **system**, I want to **capture every state transition (project activation, vendor invitation, layer locking, action approval, decision recording, etc.) as an immutable audit event**, so that **the complete governance trail is preserved**.

## Context

The BRD states audit logs must capture: user identity, action performed, timestamp, affected entity, and evidence references. Logs must be immutable, non-editable, and read-only to administrators.

## Acceptance criteria

- [ ] AC1: Every state transition in the system creates an audit event record.
- [ ] AC2: Each event captures: userId, userRole, action, timestamp, entityType, entityId, previousState, newState.
- [ ] AC3: Audit events are append-only — no update or delete operations exist on the audit table.
- [ ] AC4: Audit events are created transactionally with the state change (not eventually consistent).

## Governance and business rules

- Audit records have no DELETE or UPDATE endpoints — append-only.
- "Immutable, Non-editable, Read-only to administrators."
- **Audit:** This IS the audit system — meta-logging of audit writes is not required.

## Out of scope for this story

- User action capture beyond state transitions (STORY-081).

## Test notes

Trigger project activation — verify audit event created with correct fields. Verify no DELETE endpoint exists on audit table. Verify no UPDATE endpoint.
