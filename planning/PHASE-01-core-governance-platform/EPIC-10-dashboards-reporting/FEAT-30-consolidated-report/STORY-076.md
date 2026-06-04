---
id: STORY-076
epic: EPIC-10
feature: FEAT-30
title: Generate non-editable PDF consolidated evaluation report
status: draft
priority: must-have
estimate: l
depends_on: [STORY-066, STORY-067]
---

## User story

As a **GM / auditor**, I want to **generate a non-editable PDF report containing the executive summary, layer-wise scoring, weight application, evidence index, committee remarks summary, and final decision**, so that **the evaluation output is defensible in audit or dispute**.

## Context

The BRD states the Consolidated Evaluation Report is for GM, Audit, and Legal audiences. Format is PDF and must be non-editable.

## Acceptance criteria

- [ ] AC1: POST /reports/consolidated/{vendorId} generates a PDF report.
- [ ] AC2: PDF contains: executive summary, per-layer scores with weights, evidence index, committee remarks summary, and final decision.
- [ ] AC3: PDF is non-editable (no form fields, read-only structure).
- [ ] AC4: Only GM / Audit / Legal roles can generate this report.
- [ ] AC5: Report generation is only available for AWARDED or REJECTED vendors.

## Governance and business rules

- Report content is system-generated — no manual content insertion.
- **Audit:** Report generation logged with requesting user identity, vendor ID, and timestamp.

## Out of scope for this story

- Question-level appendix drill-down (STORY-077).

## Test notes

Generate report for AWARDED vendor — verify PDF content includes all required sections. Verify 403 for non-authorized roles. Verify 400 for vendor not yet consolidated.
