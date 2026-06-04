---
id: STORY-062
epic: EPIC-08
feature: FEAT-23
title: Committee member submits observation tagged to vendor and layer
status: draft
priority: must-have
estimate: m
depends_on: [STORY-039]
---

## User story

As a **Project Committee Member**, I want to **submit a structured observation tagged to a specific vendor and evaluation layer**, so that **my governance concern is formally recorded and must be acknowledged before consolidation**.

## Context

The BRD defines Committee Comments as structured observations that must be addressed and closed. They cannot alter scores. All comments must reach a terminal state before consolidation proceeds.

## Acceptance criteria

- [ ] AC1: Committee Member can POST an observation with text, vendor tag, and layer tag.
- [ ] AC2: Observation is created in OPEN state.
- [ ] AC3: Observation is visible to internal evaluators but not to vendors.
- [ ] AC4: Committee Member cannot alter scores or edit evaluations.
- [ ] AC5: Observations are read-only to non-committee users.

## Governance and business rules

- Committee observations are non-scoring — they are advisory/governance notes.
- **Audit:** Observation submission logged with committee member identity, observation ID, vendor tag, layer tag, and timestamp.

## Out of scope for this story

- Observation acknowledgement and closure (STORY-064).
- Blocking consolidation on open comments (STORY-065).

## Test notes

Submit observation as Committee Member — verify vendors cannot see it. Verify scores are unchanged. Verify evaluators can view but not edit.
