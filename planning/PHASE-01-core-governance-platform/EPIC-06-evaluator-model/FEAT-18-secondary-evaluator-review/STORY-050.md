---
id: STORY-050
epic: EPIC-06
feature: FEAT-18
title: Secondary evaluator approves evaluation action
status: draft
priority: must-have
estimate: s
depends_on: [STORY-048]
---

## User story

As a **Secondary Evaluator**, I want to **review and approve an evaluation action**, so that **the action advances to APPROVED state and is eligible for layer locking**.

## Context

The Secondary Evaluator verifies that the primary's answers align with the cited evidence. If satisfied, they approve the action. Approval is a pre-condition for layer locking. Secondary review does not change scoring ownership.

## Acceptance criteria

- [ ] AC1: Secondary evaluator can view the action, all answers, proposed score, and linked evidence.
- [ ] AC2: POST /evaluation-actions/{id}/approve transitions action from SUBMITTED_FOR_REVIEW to APPROVED.
- [ ] AC3: Approval is rejected if the action is not in SUBMITTED_FOR_REVIEW state.
- [ ] AC4: Only the assigned secondary evaluator can approve.

## Governance and business rules

- Secondary review validates evidence alignment — it does not change the score. Score ownership remains with the primary.
- **Audit:** Approval logged with secondary evaluator identity, action ID, and timestamp.

## Out of scope for this story

- Returning the action for correction (STORY-051).

## Test notes

Submit action as primary — approve as secondary — verify status = APPROVED. Verify non-assigned user cannot approve.
