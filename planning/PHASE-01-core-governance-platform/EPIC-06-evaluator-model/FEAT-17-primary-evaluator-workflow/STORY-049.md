---
id: STORY-049
epic: EPIC-06
feature: FEAT-17
title: Primary evaluator revises action after review returned
status: draft
priority: must-have
estimate: s
depends_on: [STORY-051]
---

## User story

As a **Primary Evaluator**, I want to **revise my evaluation action after it has been returned by the secondary evaluator**, so that **I can address correction notes and resubmit**.

## Context

The Addendum defines REVIEW_RETURNED as a valid state that loops back to DRAFT. This is the only backward state transition permitted in the entire evaluation workflow.

## Acceptance criteria

- [ ] AC1: When action is in REVIEW_RETURNED state, primary evaluator can edit answers and evidence links.
- [ ] AC2: Action transitions back to DRAFT state when primary begins editing.
- [ ] AC3: Secondary evaluator's correction notes are visible to primary during revision.
- [ ] AC4: Primary must resubmit to SUBMITTED_FOR_REVIEW after revisions.

## Governance and business rules

- REVIEW_RETURNED → DRAFT is the only permitted backward transition.
- All revisions are captured in version history.
- **Audit:** Revision start logged with primary evaluator identity, action ID, and timestamp.

## Out of scope for this story

- Contradiction resolution (STORY-055) — that is a specific sub-flow.

## Test notes

Return action from secondary — verify primary can edit. Verify correction notes visible. Verify resubmit transitions to SUBMITTED_FOR_REVIEW.
