---
id: STORY-020
epic: EPIC-02
feature: FEAT-07
title: Add question to evaluation action (all types)
status: draft
priority: must-have
estimate: m
depends_on: [STORY-016]
---

## User story

As a **System Administrator**, I want to **add a question to an evaluation action supporting all question types (free text, single-select, multi-select, yes/no, numeric, evidence citation)**, so that **evaluators have structured assessment prompts during evaluation**.

## Context

Questions are the granular assessment prompts within an action. Each question has type, intent, scoring guidance (non-binding), and required evidence types. The Addendum formalizes question-level controls as a mandatory governance feature.

## Acceptance criteria

- [ ] AC1: POST /actions/{id}/questions creates a question with type, text, intent, scoring guidance, and required evidence type(s).
- [ ] AC2: All six question types are accepted: FREE_TEXT, SINGLE_SELECT, MULTI_SELECT, YES_NO, NUMERIC, EVIDENCE_CITATION.
- [ ] AC3: Question creation rejected if framework version is PUBLISHED.
- [ ] AC4: Only FRAMEWORK_MANAGE users can add questions.
- [ ] AC5: Question appears in GET /actions/{id} in correct order.

## Governance and business rules

- Questions in PUBLISHED versions are immutable.
- **Audit:** Question addition logged with admin identity, action ID, question ID, and question type.

## Out of scope for this story

- Configuring options for select-type questions (STORY-021).
- Evidence binding during evaluation (EPIC-06).

## Test notes

Test all 6 question types. Verify 400 on PUBLISHED version.
