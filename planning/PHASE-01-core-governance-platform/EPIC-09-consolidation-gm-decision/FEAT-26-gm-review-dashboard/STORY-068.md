---
id: STORY-068
epic: EPIC-09
feature: FEAT-26
title: GM views consolidated scores and layer breakdown
status: draft
priority: must-have
estimate: m
depends_on: [STORY-066]
---

## User story

As a **Senior Manager / GM**, I want to **view the consolidated weighted scores per vendor with a layer-wise breakdown**, so that **I can make an informed award decision with full visibility of the evaluation output**.

## Context

The BRD defines the GM dashboard as showing: consolidated weighted scores, layer-wise score breakdown, kill-switch outcomes, key risks summary, and evidence reference index. Draft evaluations and AI logs are excluded.

## Acceptance criteria

- [ ] AC1: GET /gm-dashboard returns consolidated scores per vendor for completed (EVALUATION_CONSOLIDATED) vendors only.
- [ ] AC2: Layer-wise score breakdown is included per vendor.
- [ ] AC3: Kill-switch outcomes are clearly indicated for disqualified vendors.
- [ ] AC4: Only GM / Senior Management role can access this endpoint.
- [ ] AC5: Draft evaluations and vendors not yet consolidated are excluded.
- [ ] AC6: AI interaction logs are excluded from this view.

## Governance and business rules

- GM dashboard is read-only. No edit controls in this view.
- **Audit:** GM dashboard access logged with GM identity and timestamp.

## Out of scope for this story

- Decision recording (STORY-070).
- Risk summary display (STORY-069).

## Test notes

Authenticate as GM — verify only CONSOLIDATED vendors appear. Verify DRAFT vendor not shown. Verify non-GM role returns 403.
