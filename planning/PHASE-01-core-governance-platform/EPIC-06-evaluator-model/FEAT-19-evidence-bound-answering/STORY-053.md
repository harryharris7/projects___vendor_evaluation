---
id: STORY-053
epic: EPIC-06
feature: FEAT-19
title: Handle no-evidence justification flow
status: draft
priority: must-have
estimate: s
depends_on: [STORY-052]
---

## User story

As a **Primary Evaluator**, I want to **select "No evidence provided by vendor" for a question and enter a mandatory justification**, so that **I can proceed when a vendor genuinely did not provide evidence for a specific question**.

## Context

The Addendum states: "If 'No evidence provided' is selected, the system must require a short justification and optionally trigger a clarification request." This handles the legitimate case where evidence is genuinely absent.

## Acceptance criteria

- [ ] AC1: Primary evaluator can select "No evidence provided" instead of linking an artifact.
- [ ] AC2: Selection of "No evidence provided" requires a mandatory written justification (non-empty).
- [ ] AC3: System optionally prompts whether to trigger a clarification request to the vendor.
- [ ] AC4: Action with "no evidence" justifications on all questions can be submitted for review.
- [ ] AC5: Justification is visible to secondary evaluator during review.

## Governance and business rules

- "No evidence provided" with justification satisfies the evidence-binding requirement for that question.
- **Audit:** "No evidence" selection logged with evaluator identity, question ID, justification text, and timestamp.

## Out of scope for this story

- Forcing the clarification request (it is optional per Addendum).

## Test notes

Select "no evidence" without justification — verify 400. With justification — verify action can be submitted. Verify secondary sees justification.
