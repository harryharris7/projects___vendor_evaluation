---
id: STORY-083
epic: EPIC-11
feature: FEAT-35
title: Enforce audit log tamper-proof storage
status: draft
priority: must-have
estimate: m
depends_on: [STORY-080]
---

## User story

As the **system**, I want to **store audit logs in a tamper-proof, append-only manner**, so that **no user — including administrators — can modify or delete audit records**.

## Context

The BRD states: "Audit logs must be tamper-proof." This means no SQL DELETE or UPDATE on the audit table, no admin endpoint that modifies audit records, and ideally a checksum or hash chain for tamper detection.

## Acceptance criteria

- [ ] AC1: Audit table has no DELETE or UPDATE operations in the application code.
- [ ] AC2: Database constraints prevent DELETE and UPDATE on the audit table (e.g., trigger-based protection or revoke permissions).
- [ ] AC3: Each audit record includes a hash of its content for tamper detection.
- [ ] AC4: Sequential integrity is verifiable (e.g., each record hashes the previous record's hash — hash chain).

## Governance and business rules

- Tamper-proof is a hard requirement. No admin bypass.
- **Audit:** This IS the audit system — self-protection is the requirement.

## Out of scope for this story

- External audit log archival (operational concern, not application logic).

## Test notes

Attempt raw SQL DELETE on audit table — verify blocked. Verify hash chain integrity across a sequence of audit records. Tamper with one record — verify chain validation fails.
