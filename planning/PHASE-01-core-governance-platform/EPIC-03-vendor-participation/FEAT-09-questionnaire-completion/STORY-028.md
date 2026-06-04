---
id: STORY-028
epic: EPIC-03
feature: FEAT-09
title: Vendor answers single-select and multi-select questions
status: draft
priority: must-have
estimate: s
depends_on: [STORY-021, STORY-027]
---

## User story

As a **Vendor Authorized Representative**, I want to **answer single-select and multi-select questions by choosing from predefined options**, so that **I provide standardized structured responses**.

## Context

Select-type questions have predefined options configured in the framework version. Vendors must choose from these options — no free-text fallback for select questions in Phase-1.

## Acceptance criteria

- [ ] AC1: Vendor can select exactly one option for SINGLE_SELECT questions.
- [ ] AC2: Vendor can select one or more options for MULTI_SELECT questions.
- [ ] AC3: Invalid option IDs (not in the question's option list) are rejected.
- [ ] AC4: Partial saves permitted as with other types.

## Governance and business rules

- Options are fixed and configured by the administrator — vendors cannot introduce free text in place of option selection.
- **Audit:** Option selection logged with vendor ID, question ID, selected option ID(s), and timestamp.

## Out of scope for this story

- Free-text fallback for select questions (not in BRD scope for Phase-1).

## Test notes

Verify SINGLE_SELECT rejects multiple selections. Verify invalid option ID returns 400.
