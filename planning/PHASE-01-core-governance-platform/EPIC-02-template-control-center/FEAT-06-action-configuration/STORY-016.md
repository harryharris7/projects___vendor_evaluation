---
id: STORY-016
epic: EPIC-02
feature: FEAT-06
title: Add evaluation action to layer in draft framework
status: draft
priority: must-have
estimate: s
depends_on: [STORY-012]
---

## User story

As a **System Administrator**, I want to **add an evaluation action to a layer in a draft framework version**, so that **evaluators have specific assessment units to complete during evaluation**.

## Context

Evaluation Actions are the atomic evaluation units (e.g., L2-01). Each action has one primary owner role and is independently scored (0–5). Actions are configurable per layer within min/max bounds.

## Acceptance criteria

- [ ] AC1: POST /framework-versions/{id}/layers/{layerId}/actions creates an action with name, description, primary owner role, and weight.
- [ ] AC2: Action creation is rejected if the framework version is PUBLISHED.
- [ ] AC3: Only FRAMEWORK_MANAGE users can add actions.
- [ ] AC4: Action appears in layer detail in correct order.

## Governance and business rules

- Actions can only be added to DRAFT versions.
- **Audit:** Action addition logged with admin identity, layer ID, action ID, and timestamp.

## Out of scope for this story

- Action weight/count validation (STORY-019).
- Adding questions to action (STORY-020).

## Test notes

Verify 400 if version PUBLISHED. Verify action appears in layer detail.
