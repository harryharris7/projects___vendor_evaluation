---
id: STORY-039
epic: EPIC-05
feature: FEAT-13
title: Open Layer-1 for vendor after submission
status: draft
priority: must-have
estimate: s
depends_on: [STORY-030]
---

## User story

As the **system**, I want to **open Layer-1 evaluation for a vendor automatically once their submission is received**, so that **the Engineering Evaluator can begin the L1 assessment**.

## Context

The high-level lifecycle is: Vendor Submission → Layer-1 Evaluation. L1 opens per-vendor, not globally. A vendor in SUBMITTED state is ready for L1. The BRD state machine: Submitted → L1 In Progress.

## Acceptance criteria

- [ ] AC1: When a vendor's status transitions to SUBMITTED, their L1 evaluation actions become accessible to Engineering Evaluators.
- [ ] AC2: Vendor status transitions from SUBMITTED to L1_IN_PROGRESS when the first L1 action is opened.
- [ ] AC3: L1 evaluation actions are not accessible for vendors still in INVITED state.

## Governance and business rules

- Layer sequencing is system-enforced, not user-driven.
- **Audit:** L1 open event logged with vendor ID, project ID, and timestamp.

## Out of scope for this story

- Layer locking (STORY-045).
- Kill-switch (STORY-041).

## Test notes

Submit vendor questionnaire — verify L1 actions become accessible. Verify L1 inaccessible for INVITED vendor.
