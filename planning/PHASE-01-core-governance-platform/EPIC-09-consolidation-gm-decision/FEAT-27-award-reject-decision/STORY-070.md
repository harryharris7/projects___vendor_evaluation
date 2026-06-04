---
id: STORY-070
epic: EPIC-09
feature: FEAT-27
title: GM records award or reject decision
status: draft
priority: must-have
estimate: m
depends_on: [STORY-068]
---

## User story

As a **Senior Manager / GM**, I want to **record the final award or reject decision for each vendor with decision remarks**, so that **the outcome is formally captured and permanently logged**.

## Context

The BRD states: "Record final decision. Capture decision remarks. Lock final outcome. Decision is immutable once recorded. Timestamp and decision-maker identity logged."

## Acceptance criteria

- [ ] AC1: POST /gm-dashboard/vendors/{id}/decision accepts outcome (AWARDED or REJECTED) and mandatory decision remarks.
- [ ] AC2: Decision remarks must be non-empty.
- [ ] AC3: Only GM / Senior Management role can record a decision.
- [ ] AC4: Decision is recorded against the EVALUATION_CONSOLIDATED vendor.
- [ ] AC5: Vendor status transitions to AWARDED or REJECTED.

## Governance and business rules

- Decision is immutable once recorded — no edit, no undo.
- Timestamp and GM identity are recorded permanently.
- **Audit:** Decision logged with GM identity, vendor ID, outcome, remarks, and timestamp. This is a permanent, immutable audit record.

## Out of scope for this story

- Decision immutability enforcement (STORY-071).
- Post-award transition (STORY-071).

## Test notes

Record AWARDED decision — verify vendor status = AWARDED. Attempt to change decision — verify 400. Verify 403 for non-GM role.
