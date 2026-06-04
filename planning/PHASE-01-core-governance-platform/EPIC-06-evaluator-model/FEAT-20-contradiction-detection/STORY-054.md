---
id: STORY-054
epic: EPIC-06
feature: FEAT-20
title: Secondary evaluator flags contradiction with conflicting evidence
status: draft
priority: must-have
estimate: m
depends_on: [STORY-050]
---

## User story

As a **Secondary Evaluator**, I want to **flag a contradiction on a specific question answer and attach conflicting evidence**, so that **the discrepancy is formally recorded and must be resolved before the action can be approved**.

## Context

The Addendum states: "If Secondary Evaluator disputes an answer, Secondary can flag 'Contradiction' and must attach the conflicting evidence. Contradictions must be resolved before the action can be approved."

## Acceptance criteria

- [ ] AC1: Secondary evaluator can flag a specific question as CONTRADICTED with a mandatory conflicting evidence attachment.
- [ ] AC2: Flagging a contradiction blocks approval of the action.
- [ ] AC3: The contradiction flag is visible to both primary and secondary.
- [ ] AC4: Conflicting evidence artifact is required — cannot flag without attaching evidence.
- [ ] AC5: Only the assigned secondary evaluator can flag contradictions.

## Governance and business rules

- Contradiction must be attached with evidence — a subjective disagreement alone is not sufficient.
- **Audit:** Contradiction flag logged with secondary identity, question ID, conflicting evidence ID, and timestamp.

## Out of scope for this story

- Resolving the contradiction (STORY-055).

## Test notes

Flag contradiction without evidence — verify 400. Flag with evidence — verify action approval blocked. Verify contradiction visible to primary.
