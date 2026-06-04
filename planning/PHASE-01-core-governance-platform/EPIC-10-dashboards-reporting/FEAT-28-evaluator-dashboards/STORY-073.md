---
id: STORY-073
epic: EPIC-10
feature: FEAT-28
title: Evaluator views layer-specific vendor status and evidence completeness
status: draft
priority: must-have
estimate: m
depends_on: [STORY-039, STORY-056]
---

## User story

As an **internal evaluator**, I want to **view a layer-specific dashboard showing each vendor's evaluation status and evidence completeness for that layer**, so that **I can track progress across all vendors I am evaluating**.

## Context

The BRD defines per-layer dashboards: vendor status (Not Started, In Progress, Completed, Locked), assigned evaluator(s), evidence completeness indicator, and kill-switch flag (Layer-1 only). Evaluators can only see layers they are authorized for.

## Acceptance criteria

- [ ] AC1: GET /dashboard/layers/{layerId} returns vendor status list for the specified layer.
- [ ] AC2: Each vendor entry shows: status, assigned evaluator(s), evidence completeness percentage.
- [ ] AC3: Layer-1 entries include a kill-switch flag indicator.
- [ ] AC4: Evaluators only see layers matching their role authorization.
- [ ] AC5: Evidence completeness = (questions with evidence linked / total questions) as percentage.

## Governance and business rules

- Layer dashboard is filtered by evaluator's authorized layers.
- **Audit:** Not individually audited per view.

## Out of scope for this story

- Cross-layer summary (evaluator home dashboard covers this — STORY-072).

## Test notes

Assign Engineering Evaluator to L1 — verify L1 dashboard accessible. Verify L2 dashboard returns 403 for Engineering Evaluator if not assigned. Verify kill-switch flag only shows on L1.
