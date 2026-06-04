---
id: STORY-081
epic: EPIC-11
feature: FEAT-33
title: Capture user action (score, comment, evidence) as audit event
status: draft
priority: must-have
estimate: m
depends_on: [STORY-080]
---

## User story

As the **system**, I want to **capture every significant user action (scoring, commenting, evidence upload/link, magic link generation, report generation) as an immutable audit event**, so that **every action is traceable to a specific user and time**.

## Context

The BRD requires: "Every score, comment, and decision must be traceable to: a specific user, a specific role, a specific evidence artifact, a specific point in time. No anonymous or untraceable actions allowed."

## Acceptance criteria

- [ ] AC1: Score proposals, evidence uploads, evidence links, comment submissions, and report generations each create audit events.
- [ ] AC2: Each event includes: userId, userRole, action, timestamp, entityType, entityId, and relevant payload reference.
- [ ] AC3: Evidence reference IDs are captured when the action involves evidence linking.
- [ ] AC4: Magic link generation and vendor authentication events are captured.

## Governance and business rules

- No anonymous actions — every event must have a userId.
- **Audit:** This IS the audit system.

## Out of scope for this story

- Question-level audit detail (STORY-082).

## Test notes

Upload evidence — verify audit event with artifact ID. Propose score — verify audit event with score value. Verify no audit events have null userId.
