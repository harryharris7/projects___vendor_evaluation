---
id: STORY-021
epic: EPIC-02
feature: FEAT-07
title: Configure options for select-type questions
status: draft
priority: must-have
estimate: s
depends_on: [STORY-020]
---

## User story

As a **System Administrator**, I want to **add and edit answer options for SINGLE_SELECT and MULTI_SELECT questions**, so that **evaluators have predefined choices when answering**.

## Context

Select-type questions require a list of options. Options are part of the frozen framework version — they cannot be changed once published.

## Acceptance criteria

- [ ] AC1: POST /questions/{id}/options adds an option with label and optional value to a select-type question.
- [ ] AC2: PUT /questions/{id}/options/{optionId} updates an option.
- [ ] AC3: DELETE /questions/{id}/options/{optionId} removes an option.
- [ ] AC4: All option operations rejected if framework version is PUBLISHED.
- [ ] AC5: Options are rejected on FREE_TEXT, YES_NO, NUMERIC, or EVIDENCE_CITATION question types.

## Governance and business rules

- Options in PUBLISHED versions are immutable.
- **Audit:** Option changes logged with admin identity and question ID.

## Out of scope for this story

- Scoring guidance per option (advisory metadata, not enforced scoring).

## Test notes

Verify options only accepted on SINGLE_SELECT/MULTI_SELECT. Verify 400 if version PUBLISHED.
