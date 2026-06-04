---
id: STORY-013
epic: EPIC-02
feature: FEAT-05
title: Edit evaluation layer in draft framework version
status: draft
priority: must-have
estimate: xs
depends_on: [STORY-012]
---

## User story

As a **System Administrator**, I want to **edit a layer's name, order, or weight in a draft framework version**, so that **I can correct configuration before publishing**.

## Context

All layer edits must be blocked once the framework version is PUBLISHED. This is the core governance rule: questions and structure are fixed for any project already bound to a version.

## Acceptance criteria

- [ ] AC1: PUT /framework-versions/{id}/layers/{layerId} updates name, order, or weight.
- [ ] AC2: Edit is rejected if the framework version is PUBLISHED.
- [ ] AC3: Only FRAMEWORK_MANAGE users can edit layers.

## Governance and business rules

- PUBLISHED version layers are immutable.
- **Audit:** Layer edit logged with admin identity, layer ID, changed fields, and timestamp.

## Out of scope for this story

- Reordering via drag-and-drop (deferred, nice-to-have).

## Test notes

Verify edit succeeds on DRAFT version. Verify 400 on PUBLISHED version.
