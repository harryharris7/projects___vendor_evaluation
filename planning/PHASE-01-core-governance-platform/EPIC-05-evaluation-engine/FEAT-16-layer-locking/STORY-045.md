---
id: STORY-045
epic: EPIC-05
feature: FEAT-16
title: Lock evaluation layer after all actions approved
status: draft
priority: must-have
estimate: m
depends_on: [STORY-050, STORY-040]
---

## User story

As an **authorized evaluator**, I want to **lock an evaluation layer once all its actions are in APPROVED state**, so that **the layer scores are permanently recorded and the next layer can open**.

## Context

Locking is the terminal state for a layer. It is triggered once all actions within the layer are APPROVED. Locking enables the next layer to open. The transition is irreversible.

## Acceptance criteria

- [ ] AC1: POST /evaluation/vendors/{id}/layers/{layerId}/lock transitions the layer to LOCKED.
- [ ] AC2: Lock is rejected if any action within the layer is not in APPROVED state.
- [ ] AC3: Lock is rejected if any critical clarification thread is open for this vendor.
- [ ] AC4: After locking, no action within the layer can be edited.
- [ ] AC5: Locking triggers the opening of the next layer (STORY-040).

## Governance and business rules

- Layer locking is irreversible with no exceptions.
- **Audit:** Layer lock event logged with evaluator identity, layer ID, vendor ID, and timestamp.

## Out of scope for this story

- Immutability enforcement post-lock (STORY-046).

## Test notes

Attempt lock with one action DRAFT — verify 400. Approve all actions — lock — verify status = LOCKED. Verify next layer becomes accessible.
