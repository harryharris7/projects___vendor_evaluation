---
id: STORY-044
epic: EPIC-05
feature: FEAT-15
title: Assign secondary evaluator to evaluation action
status: draft
priority: must-have
estimate: s
depends_on: [STORY-043]
---

## User story

As a **System Administrator**, I want to **assign a secondary evaluator to each evaluation action**, so that **every action has an independent reviewer responsible for verifying evidence alignment**.

## Context

The Addendum defines the secondary evaluator as the reviewer who verifies answers against cited evidence, flags discrepancies, and approves or requests correction. Primary and secondary must be different users.

## Acceptance criteria

- [ ] AC1: PATCH /evaluation-actions/{id}/secondary-evaluator assigns a user as the secondary evaluator.
- [ ] AC2: The secondary evaluator cannot be the same user as the primary.
- [ ] AC3: Secondary evaluator can be reassigned before the action is LOCKED.
- [ ] AC4: Only SYSTEM_ADMIN or project-level admin can assign.

## Governance and business rules

- Primary and Secondary must be different users — no self-review.
- **Audit:** Secondary evaluator assignment logged with admin identity, action ID, assigned user ID, and timestamp.

## Out of scope for this story

- Secondary evaluator review workflow (STORY-050, STORY-051).

## Test notes

Assign same user as both primary and secondary — verify 400. Assign different users — verify success.
