---
id: STORY-072
epic: EPIC-10
feature: FEAT-28
title: Evaluator views assigned actions and pending items
status: draft
priority: must-have
estimate: m
depends_on: [STORY-043, STORY-044]
---

## User story

As an **internal evaluator**, I want to **see my assigned evaluation actions, pending submissions, open clarifications, and approaching deadlines on my home dashboard**, so that **I can manage my evaluation workload without missing obligations**.

## Context

The BRD defines mandatory evaluator dashboard widgets: Assigned Evaluation Actions (by layer), Pending Submissions/Clarifications, Locked vs Open Layers, Approaching Deadlines, Comment Closure Status. No cross-vendor comparison or aggregated scoring is shown.

## Acceptance criteria

- [ ] AC1: GET /dashboard/evaluator returns actions assigned to the authenticated evaluator, grouped by layer.
- [ ] AC2: Pending clarification threads requiring response are listed.
- [ ] AC3: Layer open/locked status is visible per vendor.
- [ ] AC4: Deadline warnings appear for actions approaching their deadline.
- [ ] AC5: No cross-vendor comparison or aggregated scoring is shown.
- [ ] AC6: No ranking view is included.

## Governance and business rules

- Dashboard shows only layers and vendors the evaluator is authorized for.
- **Audit:** Dashboard access is not individually logged per load, but actions taken from it are.

## Out of scope for this story

- Layer-specific vendor status view (STORY-073).

## Test notes

Assign actions to evaluator — verify dashboard returns them grouped by layer. Verify no cross-vendor scoring shown. Verify 403 for vendor role.
