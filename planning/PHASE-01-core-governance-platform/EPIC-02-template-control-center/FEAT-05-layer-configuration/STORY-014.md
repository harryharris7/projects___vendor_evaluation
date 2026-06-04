---
id: STORY-014
epic: EPIC-02
feature: FEAT-05
title: Delete evaluation layer from draft framework version
status: draft
priority: must-have
estimate: xs
depends_on: [STORY-012]
---

## User story

As a **System Administrator**, I want to **delete a layer from a draft framework version**, so that **I can remove layers added in error before publishing**.

## Context

Deletion of layers is only permitted in DRAFT status. Once published, the structure is frozen. Deleting a layer also removes all its child actions and questions.

## Acceptance criteria

- [ ] AC1: DELETE /framework-versions/{id}/layers/{layerId} removes the layer and all its child actions and questions.
- [ ] AC2: Delete is rejected if the framework version is PUBLISHED.
- [ ] AC3: Only FRAMEWORK_MANAGE users can delete layers.

## Governance and business rules

- Deletion cascades to child actions and questions.
- PUBLISHED version structure is immutable.
- **Audit:** Layer deletion logged with admin identity, layer ID, and timestamp.

## Out of scope for this story

- Deletion of individual actions or questions (STORY-018, STORY-023).

## Test notes

Verify cascade delete removes child actions and questions. Verify 400 on PUBLISHED version.
