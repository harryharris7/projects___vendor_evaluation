---
id: STORY-012
epic: EPIC-02
feature: FEAT-05
title: Add evaluation layer to draft framework version
status: draft
priority: must-have
estimate: s
depends_on: [STORY-009]
---

## User story

As a **System Administrator**, I want to **add an evaluation layer (L1–L4) to a draft framework version with a name, order position, and weight**, so that **the evaluation structure is defined before publishing**.

## Context

The BRD defines a fixed 4-layer evaluation structure. Layers are ordered and weighted. The system must enforce that layer weights sum to 100% at publish time. During drafting, weights are configurable.

## Acceptance criteria

- [ ] AC1: POST /framework-versions/{id}/layers creates a layer with name, order, and weight percentage.
- [ ] AC2: Layer creation is rejected if the framework version is PUBLISHED.
- [ ] AC3: Only FRAMEWORK_MANAGE users can add layers.
- [ ] AC4: Layer appears in GET /framework-versions/{id} in correct order.

## Governance and business rules

- Layers can only be added to DRAFT versions.
- **Audit:** Layer addition logged with admin identity, version ID, layer ID, and timestamp.

## Out of scope for this story

- Weight sum validation (enforced at publish — STORY-010).
- Adding actions to the layer (STORY-016).

## Test notes

Verify 400 if version is PUBLISHED. Verify layer appears in version detail.
