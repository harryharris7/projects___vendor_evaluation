---
id: STORY-071
epic: EPIC-09
feature: FEAT-27
title: Enforce decision immutability and trigger post-award transition
status: draft
priority: must-have
estimate: s
depends_on: [STORY-070]
---

## User story

As the **system**, I want to **prevent any modification of a recorded GM decision and transition the awarded vendor to execution tracking state**, so that **the evaluation lifecycle concludes in a governance-safe manner**.

## Context

AWARDED and REJECTED are terminal evaluation states. An awarded vendor transitions to execution tracking — an observational record linked to the full evaluation history.

## Acceptance criteria

- [ ] AC1: PATCH/PUT on a vendor with AWARDED or REJECTED status returns 400.
- [ ] AC2: Awarded vendor status transitions to EXECUTION_TRACKING.
- [ ] AC3: Execution tracking record is created linked to the full evaluation history.
- [ ] AC4: Rejected vendor record is preserved with full evaluation history for audit.

## Governance and business rules

- AWARDED / REJECTED are terminal evaluation states.
- Execution tracking is observational only — no evaluation scoring occurs post-award.
- **Audit:** Post-award transition logged with system identity, vendor ID, and timestamp.

## Out of scope for this story

- Post-award data capture content (Phase-2 enhancement).

## Test notes

Record decision — attempt subsequent PATCH — verify 400. Verify AWARDED vendor has EXECUTION_TRACKING record. Verify evaluation history linked.
