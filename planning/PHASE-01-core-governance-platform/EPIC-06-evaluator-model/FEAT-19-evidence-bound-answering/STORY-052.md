---
id: STORY-052
epic: EPIC-06
feature: FEAT-19
title: Enforce evidence link per question — block submission without evidence
status: draft
priority: must-have
estimate: m
depends_on: [STORY-047, STORY-056]
---

## User story

As the **system**, I want to **require the primary evaluator to link at least one Evidence Artifact per question before submission**, so that **no evaluation answer exists without traceable evidence**.

## Context

The Addendum states: "Answers without evidence linkage cannot be submitted for review." This is a mandatory governance control — evidence binding is a precondition for advancing the action.

## Acceptance criteria

- [ ] AC1: Primary evaluator can link one or more Evidence Artifacts to each question answer.
- [ ] AC2: Submitting the action for review is rejected if any question has no evidence link and no "no evidence" justification.
- [ ] AC3: The UI prevents submission and highlights unevidenced questions.
- [ ] AC4: Server-side validation independently enforces this rule.

## Governance and business rules

- Evidence-bound answering is enforced server-side; UI enforcement is supplementary.
- **Audit:** Evidence links recorded per question, per evaluator, per submission attempt.

## Out of scope for this story

- The "No evidence provided" justification flow (STORY-053).
- Evidence artifact upload mechanics (STORY-056).

## Test notes

Submit action without evidence on one question — verify 400. Link evidence to all questions — verify submission succeeds.
