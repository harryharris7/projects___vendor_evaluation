---
id: STORY-019
epic: EPIC-02
feature: FEAT-06
title: Enforce action count bounds and weight sum per layer
status: draft
priority: must-have
estimate: s
depends_on: [STORY-010, STORY-016]
---

## User story

As the **system**, I want to **reject a publish attempt when any layer's action weights do not sum to 100% or action count falls outside configured min/max bounds**, so that **the framework structure is always valid**.

## Context

The BRD Addendum states: "Layer-2 must have minimum 3 actions and maximum 10 actions." Each layer's action weights must also sum to 100% for scoring to be valid. These are hard validation gates at publish time.

## Acceptance criteria

- [ ] AC1: Publish rejected if any layer's action count is below the configured minimum for that layer.
- [ ] AC2: Publish rejected if any layer's action count exceeds the configured maximum for that layer.
- [ ] AC3: Publish rejected if any layer's action weights do not sum to 100%.
- [ ] AC4: Error response identifies the offending layer and constraint.

## Governance and business rules

- Min/max bounds and weight sums are server-side enforced at publish.
- **Audit:** Constraint violations at publish attempt are logged.

## Out of scope for this story

- Layer weight sum validation (STORY-015).

## Test notes

Configure layer with 2 actions where minimum is 3 — verify publish blocked. Configure actions summing to 90% weight — verify publish blocked.
