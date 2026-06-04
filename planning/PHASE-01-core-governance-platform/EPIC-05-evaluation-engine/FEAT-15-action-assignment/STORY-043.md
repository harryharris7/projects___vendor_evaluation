---
id: STORY-043
epic: EPIC-05
feature: FEAT-15
title: Assign primary evaluator to evaluation action
status: draft
priority: must-have
estimate: s
depends_on: [STORY-039, STORY-009]
---

## User story

As a **System Administrator**, I want to **assign a primary evaluator to each evaluation action for a vendor**, so that **each action has exactly one owner responsible for answering questions and proposing a score**.

## Context

The Addendum states: "Each Evaluation Action shall have one Primary Evaluator (authoring)." The BRD defines per-layer role ownership rules (e.g., Engineering Evaluator owns L1 actions). Assignment must respect these rules.

## Acceptance criteria

- [ ] AC1: PATCH /evaluation-actions/{id}/primary-evaluator assigns a user as the primary evaluator.
- [ ] AC2: Assignment is rejected if the user's role does not match the layer's permitted primary owner role.
- [ ] AC3: Each action can have only one primary evaluator at a time.
- [ ] AC4: Primary evaluator can be reassigned before the action is LOCKED.
- [ ] AC5: Only SYSTEM_ADMIN or project-level admin can assign.

## Governance and business rules

- Role-to-layer ownership is enforced (Engineering → L1, Finance → L2 Commercial, etc.).
- **Audit:** Primary evaluator assignment logged with admin identity, action ID, assigned user ID, and timestamp.

## Out of scope for this story

- Secondary evaluator assignment (STORY-044).

## Test notes

Assign Finance Evaluator to L1 action — verify 400 (wrong role). Assign Engineering Evaluator to L1 — verify success.
