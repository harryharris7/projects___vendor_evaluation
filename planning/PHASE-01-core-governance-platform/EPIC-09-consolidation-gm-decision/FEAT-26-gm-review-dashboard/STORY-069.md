---
id: STORY-069
epic: EPIC-09
feature: FEAT-26
title: GM views key risks and evidence reference index
status: draft
priority: must-have
estimate: m
depends_on: [STORY-067, STORY-068]
---

## User story

As a **Senior Manager / GM**, I want to **view a summary of key risks, committee observations, and the evidence reference index for each vendor**, so that **my decision is fully informed and defensible**.

## Context

The GM needs visibility into risks flagged during the evaluation and the evidence supporting all scores. Only CLOSED observations are shown — OPEN observations should have been resolved before consolidation.

## Acceptance criteria

- [ ] AC1: GM dashboard includes a risks and observations summary per vendor (sourced from committee comments).
- [ ] AC2: Evidence reference index is accessible from the GM dashboard per vendor.
- [ ] AC3: Committee remarks summary shows only CLOSED observations.
- [ ] AC4: No partial or draft evaluation data is shown.

## Governance and business rules

- GM view is read-only — no ability to edit observations or evidence.
- **Audit:** GM access to risk/evidence detail logged with GM identity and timestamp.

## Out of scope for this story

- Award/reject decision (STORY-070).

## Test notes

Complete evaluation with committee comments — verify closed comments appear in GM risks summary. Verify open comments do not appear.
