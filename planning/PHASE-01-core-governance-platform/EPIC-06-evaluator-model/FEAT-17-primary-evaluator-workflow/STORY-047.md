---
id: STORY-047
epic: EPIC-06
feature: FEAT-17
title: Primary evaluator answers questions and proposes action score
status: draft
priority: must-have
estimate: m
depends_on: [STORY-043, STORY-020, STORY-052]
---

## User story

As a **Primary Evaluator**, I want to **answer all questions in my assigned evaluation action, link evidence, and propose an action score (0–5)**, so that **my assessment is formally recorded and ready for secondary review**.

## Context

The Addendum defines primary evaluator responsibilities: answer all questions, attach evidence references, propose the action score (0–5), and submit for review. The action is in DRAFT state while the primary is working.

## Acceptance criteria

- [ ] AC1: Primary evaluator can answer questions for their assigned action.
- [ ] AC2: Primary evaluator can enter a proposed score (integer 0–5) for the action.
- [ ] AC3: Score entry is blocked if any question is unanswered.
- [ ] AC4: Score entry is blocked if evidence-bound answering rules are violated (see STORY-052).
- [ ] AC5: Score is saved in DRAFT state — not yet final.
- [ ] AC6: Only the assigned primary evaluator can answer questions in this action.

## Governance and business rules

- Score range is 0–5 integer only.
- UI must force explicit acknowledgement if scoring outside guidance range.
- **Audit:** Each question answer and score proposal logged with primary evaluator identity, action ID, question ID, and timestamp.

## Out of scope for this story

- Submitting for review (STORY-048).
- Evidence attachment mechanics (STORY-052 covers enforcement).

## Test notes

Answer all questions with valid evidence — propose score 3 — verify saved as DRAFT. Attempt score without answering all questions — verify 400.
