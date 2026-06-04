---
id: STORY-074
epic: EPIC-10
feature: FEAT-29
title: Committee member views project participation and layer progress
status: draft
priority: must-have
estimate: m
depends_on: [STORY-062]
---

## User story

As a **Project Committee Member**, I want to **view vendor participation status, layer completion progress, and open vs closed committee comments**, so that **I can monitor the evaluation without interfering**.

## Context

The BRD defines the Committee Overview Dashboard. Includes: vendor participation status, layer completion progress, open/closed comments. Excludes: editable fields, partial scores, AI insights, vendor-to-vendor comparisons.

## Acceptance criteria

- [ ] AC1: GET /dashboard/committee returns vendor participation status (invited, submitted, evaluating, consolidated).
- [ ] AC2: Layer completion progress is shown per vendor (e.g., L1 Locked, L2 In Progress).
- [ ] AC3: Open vs closed committee comment count is shown.
- [ ] AC4: No partial scores or draft evaluations are visible.
- [ ] AC5: No editable fields on this dashboard.
- [ ] AC6: No vendor-to-vendor comparison is shown.
- [ ] AC7: Only Committee Member role can access this endpoint.

## Governance and business rules

- Committee dashboard is strictly read-only and non-scoring.
- **Audit:** Not individually audited per view.

## Out of scope for this story

- Observation workspace (STORY-062 — already covered in EPIC-08).

## Test notes

Verify committee member sees progress but no scores. Verify 403 for vendor role. Verify no editable fields in response.
