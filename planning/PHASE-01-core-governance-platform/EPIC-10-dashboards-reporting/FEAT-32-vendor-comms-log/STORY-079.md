---
id: STORY-079
epic: EPIC-10
feature: FEAT-32
title: Export vendor communication log
status: draft
priority: must-have
estimate: s
depends_on: [STORY-035, STORY-037]
---

## User story

As an **authorized internal user**, I want to **export a log of all system-mediated vendor communications including clarifications, FAQ publications, timestamps, and actors**, so that **all vendor interactions are traceable and auditable**.

## Context

The BRD defines the Vendor Communication Log as covering: all system-mediated communications, clarifications, FAQ publications, timestamps and actors.

## Acceptance criteria

- [ ] AC1: GET /reports/vendor-communications/{projectId} returns a structured log.
- [ ] AC2: Log includes all clarification threads, responses, and FAQ publications with timestamps and actor identities.
- [ ] AC3: Export format: JSON or CSV.
- [ ] AC4: Only authorized internal users can export.
- [ ] AC5: Vendors cannot access this export.

## Governance and business rules

- Communication log is system-generated from stored records.
- **Audit:** Export event logged with requesting identity.

## Out of scope for this story

- Vendor-side communication view (STORY-075 covers vendor dashboard).

## Test notes

Create clarification threads and FAQ items — export log — verify all communications present with correct timestamps and actors.
