---
id: STORY-075
epic: EPIC-10
feature: FEAT-29
title: Vendor views own submission and clarification status
status: draft
priority: must-have
estimate: m
depends_on: [STORY-025, STORY-030]
---

## User story

As a **Vendor Authorized Representative**, I want to **view my submission status, questionnaire completion progress, clarification requests and responses, and shared FAQ on my vendor dashboard**, so that **I can track my participation without seeing any internal evaluation data**.

## Context

The BRD defines the Vendor Dashboard as showing: submission status, questionnaire completion status, clarification requests/responses, shared FAQ. It explicitly excludes: scores, rankings, internal comments, committee remarks, other vendors' data.

## Acceptance criteria

- [ ] AC1: GET /vendor-portal/dashboard returns submission status, questionnaire completion percentage, and clarification thread summary.
- [ ] AC2: Published FAQ items are included.
- [ ] AC3: No scores, rankings, or internal comments are returned.
- [ ] AC4: No other vendor's data is accessible.
- [ ] AC5: Dashboard is scoped to the vendor's authenticated session.

## Governance and business rules

- Vendor dashboard enforces total isolation from internal evaluation data.
- **Audit:** Not individually audited per view, but vendor authentication is audited (STORY-025).

## Out of scope for this story

- Evaluator or committee dashboards (STORY-072, STORY-074).

## Test notes

Authenticate as vendor — verify dashboard shows submission and clarification data. Verify no score data in response payload. Verify no other vendor data.
