---
id: STORY-048
epic: EPIC-06
feature: FEAT-17
title: Primary evaluator submits action for secondary review
status: draft
priority: must-have
estimate: s
depends_on: [STORY-047]
---

## User story

As a **Primary Evaluator**, I want to **submit my completed evaluation action for secondary review**, so that **the secondary evaluator can verify my evidence alignment before the action is approved**.

## Context

Submitting for review transitions the action from DRAFT to SUBMITTED_FOR_REVIEW. All questions must be answered and evidence-bound answering rules must be met.

## Acceptance criteria

- [ ] AC1: POST /evaluation-actions/{id}/submit transitions action from DRAFT to SUBMITTED_FOR_REVIEW.
- [ ] AC2: Submission rejected if any question is unanswered.
- [ ] AC3: Submission rejected if evidence-bound rules are not met.
- [ ] AC4: Submission rejected if no proposed score is entered.
- [ ] AC5: Secondary evaluator is notified (in-system notification or dashboard update) that the action is awaiting review.

## Governance and business rules

- DRAFT → SUBMITTED_FOR_REVIEW transition is only valid from DRAFT state.
- **Audit:** Submission event logged with primary evaluator identity, action ID, proposed score, and timestamp.

## Out of scope for this story

- Secondary review (STORY-050, STORY-051).

## Test notes

Complete all questions with evidence — submit — verify status = SUBMITTED_FOR_REVIEW. Verify 400 if questions incomplete.
