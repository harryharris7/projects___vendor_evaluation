---
id: STORY-006
epic: EPIC-01
feature: FEAT-02
title: List and view vendor master records
status: draft
priority: must-have
estimate: xs
depends_on: [STORY-005]
---

## User story

As an **authorized internal user**, I want to **list and view vendor master records**, so that **I can select vendors to invite to projects**.

## Context

Vendor master records are the source list for project invitations. The list must be accessible to users with VENDOR_VIEW permission. No cross-vendor isolation applies at the master level — isolation only applies within project evaluations.

## Acceptance criteria

- [ ] AC1: GET /vendors returns a paginated list of vendor records.
- [ ] AC2: GET /vendors/{id} returns the full vendor detail.
- [ ] AC3: Only users with VENDOR_VIEW permission can access these endpoints.

## Governance and business rules

- Vendor master list is internal-only; vendors themselves cannot access it.
- **Audit:** Read access to vendor list is not individually logged (bulk read), but actions taken on vendor records are.

## Out of scope for this story

- Project-specific vendor data or evaluation history.

## Test notes

Verify pagination works. Verify 403 without VENDOR_VIEW.
