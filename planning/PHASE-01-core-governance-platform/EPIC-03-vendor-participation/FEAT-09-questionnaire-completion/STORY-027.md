---
id: STORY-027
epic: EPIC-03
feature: FEAT-09
title: Vendor answers text, yes/no, and numeric questions
status: draft
priority: must-have
estimate: m
depends_on: [STORY-025, STORY-020]
---

## User story

As a **Vendor Authorized Representative**, I want to **answer free-text, yes/no, and numeric questions in my assigned questionnaire**, so that **I can provide the required structured information**.

## Context

Questionnaires are formal structured submissions. Each response becomes an Evidence Artifact automatically linked to the project, vendor, and relevant evaluation layer. The BRD prohibits free-form survey builders in Phase-1.

## Acceptance criteria

- [ ] AC1: Vendor can save a FREE_TEXT answer (multi-line text).
- [ ] AC2: Vendor can save a YES_NO answer (boolean).
- [ ] AC3: Vendor can save a NUMERIC answer (number within expected range).
- [ ] AC4: Answers are saved per-question against the vendor's ProjectVendor record.
- [ ] AC5: Partial saves are permitted (vendor can return and continue).
- [ ] AC6: Vendor cannot access another vendor's questionnaire.

## Governance and business rules

- Responses are auto-linked as Evidence Artifacts at submission (STORY-033).
- **Audit:** Each answer save is logged with vendor ID, question ID, and timestamp.

## Out of scope for this story

- Select-type and file-upload questions (STORY-028, STORY-029).
- Final submission (STORY-030).

## Test notes

Verify answer save returns 200. Verify vendor isolation — Vendor A cannot read Vendor B's answers.
