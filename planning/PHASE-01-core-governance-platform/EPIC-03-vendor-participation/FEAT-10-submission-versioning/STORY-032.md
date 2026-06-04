---
id: STORY-032
epic: EPIC-03
feature: FEAT-10
title: Flag late submission without overwriting
status: draft
priority: must-have
estimate: s
depends_on: [STORY-030, STORY-031]
---

## User story

As the **system**, I want to **flag a vendor submission received after the deadline as late without overwriting or rejecting it**, so that **the submission is recorded with its timestamp and the late flag is visible to evaluators**.

## Context

The BRD states: "Late submissions are flagged, not overwritten." A late submission is still a valid submission — it is simply marked so evaluators can consider the lateness in context.

## Acceptance criteria

- [ ] AC1: A submission received after the project deadline is saved with a lateSubmission: true flag.
- [ ] AC2: The late flag is visible to internal evaluators on the vendor participation record.
- [ ] AC3: The submission content is saved in full — no data is rejected or truncated due to lateness.
- [ ] AC4: The submission deadline is configurable per project-vendor.

## Governance and business rules

- Late submissions are recorded, not rejected.
- **Audit:** Late submission flagged and logged with vendor ID, submission timestamp, deadline timestamp, and late flag.

## Out of scope for this story

- Blocking submission after deadline (the BRD flags late submissions, it does not block them).

## Test notes

Set deadline to past timestamp — submit — verify lateSubmission = true in response. Verify content is fully saved.
