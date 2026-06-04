---
id: STORY-008
epic: EPIC-01
feature: FEAT-03
title: Enforce vendor data isolation within project
status: draft
priority: must-have
estimate: m
depends_on: [STORY-007]
---

## User story

As the **system**, I want to **enforce absolute data isolation between vendors in a project**, so that **no vendor can ever see another vendor's submissions, scores, clarifications, or evaluation data**.

## Context

The BRD states: "Absolute isolation between vendors. Violation of segregation = critical failure." Every API endpoint that returns vendor-scoped data must filter strictly by the authenticated vendor's project-vendor ID. Internal users see all vendors in their authorized layers.

## Acceptance criteria

- [ ] AC1: Vendor-authenticated requests can only retrieve data belonging to their own ProjectVendor record.
- [ ] AC2: Attempting to access another vendor's data returns 403, not 404.
- [ ] AC3: Internal evaluator endpoints do not leak one vendor's data into another's response payload.
- [ ] AC4: Shared state is limited to approved public FAQ only.

## Governance and business rules

- Vendor isolation is enforced server-side on every vendor-scoped endpoint.
- Frontend checks are supplementary only; server is the authority.
- **Audit:** Any isolation violation attempt is logged as a critical security event with the requesting identity and targeted resource.

## Out of scope for this story

- FAQ visibility (STORY-038) — FAQ is the sole intentional cross-vendor shared state.

## Test notes

Authenticate as Vendor A; attempt to fetch Vendor B's submission — expect 403. Verify shared FAQ is visible to both vendors.
