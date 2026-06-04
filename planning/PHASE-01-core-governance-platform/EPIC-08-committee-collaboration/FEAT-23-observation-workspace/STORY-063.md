---
id: STORY-063
epic: EPIC-08
feature: FEAT-23
title: Enforce read-only observation workspace for committee members
status: draft
priority: must-have
estimate: s
depends_on: [STORY-062]
---

## User story

As the **system**, I want to **prevent Project Committee Members from editing scores, evaluation answers, or any evaluation record**, so that **their governance role is strictly observational**.

## Context

The BRD states committee members have "Read-only across all layers, comment access only, no scoring or editing rights." The observation workspace must enforce this.

## Acceptance criteria

- [ ] AC1: Committee Member's API calls to edit evaluation answers return 403.
- [ ] AC2: Committee Member's API calls to change scores return 403.
- [ ] AC3: Committee Member can read all layers they are assigned to.
- [ ] AC4: Committee Member can only write to the observation/comment endpoints.

## Governance and business rules

- Role enforcement is server-side via RBAC.
- **Audit:** Forbidden edit attempts by committee members logged.

## Out of scope for this story

- Observation content (STORY-062).

## Test notes

Authenticate as Committee Member — attempt PUT on evaluation action — verify 403. Verify GET on layers returns data. Verify POST on observation succeeds.
