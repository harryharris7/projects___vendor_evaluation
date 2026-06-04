---
id: STORY-030
epic: EPIC-03
feature: FEAT-09
title: Vendor submits completed questionnaire
status: draft
priority: must-have
estimate: s
depends_on: [STORY-027, STORY-028, STORY-029]
---

## User story

As a **Vendor Authorized Representative**, I want to **submit my completed questionnaire**, so that **my responses are formally recorded and the vendor participation state advances to SUBMITTED**.

## Context

Submission is a formal state transition (INVITED → SUBMITTED) that triggers evaluation workflow readiness. Once submitted, the vendor cannot modify answers without an explicit reopen action.

## Acceptance criteria

- [ ] AC1: POST /vendor-portal/questionnaire/submit transitions vendor status from INVITED to SUBMITTED.
- [ ] AC2: Submission is rejected if any mandatory question has no answer.
- [ ] AC3: Submission is rejected after the submission deadline unless explicitly reopened by an internal user.
- [ ] AC4: Vendor cannot modify answers after submission without an explicit reopen action.

## Governance and business rules

- INVITED → SUBMITTED is a state transition that triggers the evaluation workflow readiness.
- **Audit:** Submission event logged with vendor ID, project ID, timestamp, and question completion count.

## Out of scope for this story

- Versioning the submission (STORY-031).
- Late submission flagging (STORY-032).

## Test notes

Verify 400 if mandatory questions unanswered. Verify state transitions to SUBMITTED. Verify 400 if deadline passed.
