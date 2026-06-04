---
id: STORY-041
epic: EPIC-05
feature: FEAT-14
title: Engineering Evaluator triggers L1 kill-switch
status: draft
priority: must-have
estimate: m
depends_on: [STORY-039]
---

## User story

As an **Engineering Evaluator**, I want to **trigger the kill-switch for a vendor during Layer-1 evaluation**, so that **the vendor is immediately disqualified and no further evaluation is performed**.

## Context

The BRD states: "Kill-switch = immediate disqualification." This is the Engineering Evaluator's authority to halt a vendor's evaluation at Layer-1 due to a fundamental technical failure. It is irreversible.

## Acceptance criteria

- [ ] AC1: Engineering Evaluator can POST /evaluation/vendors/{id}/kill-switch with a mandatory reason.
- [ ] AC2: Vendor status transitions to DISQUALIFIED immediately.
- [ ] AC3: All L2, L3, L4 evaluation actions become inaccessible for the disqualified vendor.
- [ ] AC4: Reason for disqualification is recorded and immutable.
- [ ] AC5: Only Engineering Evaluators (L1 primary owner role) can trigger the kill-switch.

## Governance and business rules

- Disqualification is irreversible — no un-disqualify in Phase-1.
- Reason is mandatory and stored permanently.
- **Audit:** Kill-switch activation logged with evaluator identity, vendor ID, project ID, reason, and timestamp. This audit record is permanent.

## Out of scope for this story

- Downstream access enforcement (STORY-042).

## Test notes

Trigger kill-switch with a reason — verify vendor status = DISQUALIFIED. Verify Finance Evaluator cannot trigger kill-switch (403).
