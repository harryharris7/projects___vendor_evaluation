---
id: STORY-042
epic: EPIC-05
feature: FEAT-14
title: Enforce disqualification — block all downstream access
status: draft
priority: must-have
estimate: s
depends_on: [STORY-041]
---

## User story

As the **system**, I want to **block all L2, L3, and L4 evaluation access for a disqualified vendor**, so that **no further evaluation work is performed on a vendor who has failed the Layer-1 gate**.

## Context

A disqualified vendor has been rejected at the Engineering Gate. No downstream evaluation should occur. The vendor is flagged clearly in the project vendor list.

## Acceptance criteria

- [ ] AC1: Disqualified vendor's L2/L3/L4 evaluation actions return 403.
- [ ] AC2: Disqualified vendor does not appear in layer-specific evaluator work queues.
- [ ] AC3: Disqualified vendor is clearly flagged in the project vendor list.
- [ ] AC4: Disqualification reason is visible to all internal evaluators.

## Governance and business rules

- DISQUALIFIED is a terminal state for evaluation — no re-entry.
- **Audit:** Any attempt to access disqualified vendor's downstream layers is logged.

## Out of scope for this story

- Post-award workflow (EPIC-09 handles awarded vendors only).

## Test notes

Disqualify vendor — attempt to open L2 action — verify 403. Verify vendor flagged in project vendor list.
