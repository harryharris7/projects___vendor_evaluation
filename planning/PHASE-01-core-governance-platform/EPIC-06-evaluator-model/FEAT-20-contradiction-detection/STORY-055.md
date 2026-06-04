---
id: STORY-055
epic: EPIC-06
feature: FEAT-20
title: Primary evaluator resolves contradiction
status: draft
priority: must-have
estimate: m
depends_on: [STORY-054]
---

## User story

As a **Primary Evaluator**, I want to **resolve a contradiction by either correcting my answer or documenting a formal disagreement**, so that **the action can proceed to approval with the dispute on record**.

## Context

The Addendum states resolution options are: "Primary correction or documented disagreement." Both options clear the contradiction block. The resolution is immutable once recorded.

## Acceptance criteria

- [ ] AC1: Primary can resolve a contradiction by updating the answer and evidence, which clears the CONTRADICTED flag.
- [ ] AC2: Primary can resolve by submitting a formal disagreement statement that overrides the contradiction with a documented rationale.
- [ ] AC3: Either resolution path records the outcome immutably.
- [ ] AC4: After resolution, secondary can proceed to approve or return the action.
- [ ] AC5: Resolved contradictions remain visible in the action history.

## Governance and business rules

- Contradiction resolution is immutable — the resolution record cannot be deleted or edited.
- **Audit:** Resolution recorded with primary identity, question ID, resolution type (correction/disagreement), and timestamp.

## Out of scope for this story

- Layer locking (STORY-045) — that follows after approval.

## Test notes

Resolve by correction — verify CONTRADICTED flag cleared. Resolve by disagreement — verify action unblocked and disagreement note stored. Verify resolution record is immutable.
