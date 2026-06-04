---
id: STORY-034
epic: EPIC-04
feature: FEAT-11
title: Vendor raises clarification thread
status: draft
priority: must-have
estimate: s
depends_on: [STORY-025]
---

## User story

As a **Vendor Authorized Representative**, I want to **raise a clarification question to the internal evaluation team**, so that **I can seek guidance without informal off-system communication**.

## Context

Clarification threads are the formal vendor Q&A channel. They run parallel to the evaluation and do not block progression unless explicitly marked critical. Private threads are visible only to the internal team and the raising vendor.

## Acceptance criteria

- [ ] AC1: Vendor can POST a clarification thread with a question text.
- [ ] AC2: New thread is created in OPEN state, visible to internal evaluators.
- [ ] AC3: Thread is scoped to the vendor's ProjectVendor record.
- [ ] AC4: Vendor cannot see other vendors' private threads.

## Governance and business rules

- Threads are private by default until approved for public (FAQ) promotion.
- **Audit:** Thread creation logged with vendor ID, project ID, thread ID, and timestamp.

## Out of scope for this story

- Marking thread as critical (STORY-036).
- Promoting to FAQ (STORY-037).

## Test notes

Verify Vendor A's thread not visible to Vendor B. Verify thread appears in internal evaluator view.
