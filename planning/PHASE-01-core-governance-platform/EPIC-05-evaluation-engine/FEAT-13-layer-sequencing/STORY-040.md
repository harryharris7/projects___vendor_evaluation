---
id: STORY-040
epic: EPIC-05
feature: FEAT-13
title: Enforce layer sequencing — next layer blocked until prior is locked
status: draft
priority: must-have
estimate: m
depends_on: [STORY-039, STORY-045]
---

## User story

As the **system**, I want to **block opening any evaluation layer until the previous layer is fully locked**, so that **the evaluation always follows the enforced L1→L2→L3→L4 sequence**.

## Context

The BRD is explicit: "Layer N+1 cannot open until Layer N is LOCKED." This is a hard governance rule. The system has failed if a step is skipped manually.

## Acceptance criteria

- [ ] AC1: L2 evaluation actions are inaccessible until L1 is LOCKED for that vendor.
- [ ] AC2: L3 is inaccessible until L2 is LOCKED.
- [ ] AC3: L4 is inaccessible until L3 is LOCKED.
- [ ] AC4: Attempting to access a blocked layer returns 403 with a reason.
- [ ] AC5: This is enforced server-side, not only in the UI.

## Governance and business rules

- Sequencing enforcement has no exceptions.
- **Audit:** Blocked layer access attempts logged with user identity, vendor ID, and attempted layer.

## Out of scope for this story

- Disqualification (STORY-041, STORY-042).

## Test notes

With L1 in progress (not locked), attempt to open L2 action — verify 403. Lock L1 — retry L2 — verify accessible.
