---
id: STORY-004
epic: EPIC-01
feature: FEAT-01
title: Enforce pre-activation guards
status: draft
priority: must-have
estimate: s
depends_on: [STORY-003]
---

## User story

As the **system**, I want to **block vendor invitation before project activation and block framework rebinding after activation**, so that **the governance sequencing rule is enforced at the API level**.

## Context

The BRD states two hard rules: (1) no vendors can be invited before activation, (2) the framework version cannot change after activation. These are not UI warnings — they are server-side rejections.

## Acceptance criteria

- [ ] AC1: POST /projects/{id}/vendors (invite) returns 400 if project is DRAFT.
- [ ] AC2: PATCH /projects/{id}/framework returns 400 if project is ACTIVE.
- [ ] AC3: Error response body includes a clear reason code for both rejections.

## Governance and business rules

- Both rules are enforced server-side; frontend checks are UX-only.
- **Audit:** Rejected governance violations are logged with user identity, attempted action, and reason for rejection.

## Out of scope for this story

- Other state transition guards in later epics.

## Test notes

Test invite endpoint against DRAFT project. Test framework bind against ACTIVE project. Verify error codes in response body.
