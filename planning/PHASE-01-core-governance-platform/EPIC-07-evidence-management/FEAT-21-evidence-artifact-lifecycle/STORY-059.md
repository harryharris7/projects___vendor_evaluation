---
id: STORY-059
epic: EPIC-07
feature: FEAT-21
title: Prevent replacement of evidence referenced by locked evaluation
status: draft
priority: must-have
estimate: s
depends_on: [STORY-057, STORY-045]
---

## User story

As the **system**, I want to **prevent any replacement or re-versioning of evidence artifacts that are referenced by a locked evaluation layer**, so that **locked evaluation evidence is permanently immutable**.

## Context

The BRD states: "Evidence referenced by locked evaluations: Cannot be deleted. Cannot be replaced." Once a layer is locked, the evidence cited in that layer's actions must be frozen exactly as it was at lock time.

## Acceptance criteria

- [ ] AC1: POST /evidence/{id}/versions returns 400 if the artifact is referenced by any action in a LOCKED layer.
- [ ] AC2: Error response identifies the artifact as "locked evaluation reference — immutable".
- [ ] AC3: Artifacts referenced only by DRAFT or APPROVED (not yet locked) actions can still be re-versioned.

## Governance and business rules

- Locked layer evidence is permanently frozen.
- **Audit:** Rejected re-version attempt on locked-evaluation artifact logged.

## Out of scope for this story

- General deletion prevention (STORY-058).

## Test notes

Reference artifact in L1 action — lock L1 — attempt new version — verify 400. Same artifact referenced only in DRAFT action — verify new version succeeds.
