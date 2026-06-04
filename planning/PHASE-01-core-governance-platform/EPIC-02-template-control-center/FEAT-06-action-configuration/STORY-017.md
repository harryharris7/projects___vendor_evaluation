---
id: STORY-017
epic: EPIC-02
feature: FEAT-06
title: Edit evaluation action in draft framework
status: draft
priority: must-have
estimate: xs
depends_on: [STORY-016]
---

## User story

As a **System Administrator**, I want to **edit an action's name, description, owner role, or weight in a draft framework**, so that **I can correct configuration before publishing**.

## Context

All action edits must be blocked once the framework version is PUBLISHED. Actions in a live project cannot be changed.

## Acceptance criteria

- [ ] AC1: PUT /framework-versions/{id}/layers/{layerId}/actions/{actionId} updates the action fields.
- [ ] AC2: Edit is rejected if the framework version is PUBLISHED.
- [ ] AC3: Only FRAMEWORK_MANAGE users can edit actions.

## Governance and business rules

- PUBLISHED version actions are immutable.
- **Audit:** Action edit logged with admin identity, action ID, changed fields, and timestamp.

## Out of scope for this story

- Reorder actions (deferred drag-and-drop).

## Test notes

Verify edit on DRAFT. Verify 400 on PUBLISHED.
