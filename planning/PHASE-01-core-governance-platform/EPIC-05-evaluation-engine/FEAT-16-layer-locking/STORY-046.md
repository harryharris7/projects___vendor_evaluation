---
id: STORY-046
epic: EPIC-05
feature: FEAT-16
title: Enforce layer lock immutability
status: draft
priority: must-have
estimate: s
depends_on: [STORY-045]
---

## User story

As the **system**, I want to **reject all edit, delete, or overwrite attempts on a locked layer and its actions**, so that **the immutability guarantee of the BRD is enforced at the API level**.

## Context

The BRD states: "Once an evaluation layer is locked: No edits. No deletions. No overwrites." This is unconditional — no admin backdoor exists.

## Acceptance criteria

- [ ] AC1: PUT/PATCH on any action within a LOCKED layer returns 400.
- [ ] AC2: DELETE on any action or question in a LOCKED layer returns 400.
- [ ] AC3: Score changes on LOCKED actions return 400.
- [ ] AC4: Error response includes "layer is locked" as the reason code.

## Governance and business rules

- "No edits. No deletions. No overwrites." — no exceptions, no admin backdoor.
- **Audit:** Rejected mutation attempts on locked layers logged with user identity and attempted action.

## Out of scope for this story

- Evidence immutability (STORY-058, STORY-059).

## Test notes

Lock a layer — attempt PUT on action — verify 400 with "layer is locked". Verify from multiple roles that lock is universal.
