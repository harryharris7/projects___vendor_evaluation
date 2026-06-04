---
id: STORY-018
epic: EPIC-02
feature: FEAT-06
title: Delete evaluation action from draft framework
status: draft
priority: must-have
estimate: xs
depends_on: [STORY-016]
---

## User story

As a **System Administrator**, I want to **delete an action from a draft framework layer**, so that **I can remove actions added in error before publishing**.

## Context

Deletion of actions is only permitted in DRAFT status. Deleting an action also removes all its child questions and their options.

## Acceptance criteria

- [ ] AC1: DELETE /framework-versions/{id}/layers/{layerId}/actions/{actionId} removes the action and all its child questions.
- [ ] AC2: Delete is rejected if the framework version is PUBLISHED.
- [ ] AC3: Only FRAMEWORK_MANAGE users can delete actions.

## Governance and business rules

- Deletion cascades to child questions and their options.
- **Audit:** Action deletion logged with admin identity and action ID.

## Out of scope for this story

- Deleting individual questions (STORY-023).

## Test notes

Verify cascade to questions. Verify 400 on PUBLISHED version.
