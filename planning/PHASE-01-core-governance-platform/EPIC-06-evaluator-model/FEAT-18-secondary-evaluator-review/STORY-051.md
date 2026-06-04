---
id: STORY-051
epic: EPIC-06
feature: FEAT-18
title: Secondary evaluator returns action with correction notes
status: draft
priority: must-have
estimate: s
depends_on: [STORY-048]
---

## User story

As a **Secondary Evaluator**, I want to **return an evaluation action to the primary evaluator with correction notes**, so that **discrepancies or insufficient evidence can be addressed before approval**.

## Context

The Addendum defines REVIEW_RETURNED as a valid state. Correction notes are mandatory when returning an action. The primary must address them and resubmit.

## Acceptance criteria

- [ ] AC1: POST /evaluation-actions/{id}/return with mandatory correction notes transitions action to REVIEW_RETURNED.
- [ ] AC2: Return requires a non-empty correction note.
- [ ] AC3: Action transitions to REVIEW_RETURNED from SUBMITTED_FOR_REVIEW.
- [ ] AC4: Only the assigned secondary evaluator can return the action.
- [ ] AC5: Correction notes are visible to the primary evaluator.

## Governance and business rules

- Correction notes are immutable once submitted.
- **Audit:** Return event logged with secondary evaluator identity, action ID, correction note, and timestamp.

## Out of scope for this story

- Contradiction detection (STORY-054) — that is a specific flagging flow.

## Test notes

Submit action — return with note — verify status = REVIEW_RETURNED. Verify 400 if correction note is blank.
