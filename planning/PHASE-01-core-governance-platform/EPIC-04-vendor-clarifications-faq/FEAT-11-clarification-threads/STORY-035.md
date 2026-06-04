---
id: STORY-035
epic: EPIC-04
feature: FEAT-11
title: Internal evaluator responds to clarification thread
status: draft
priority: must-have
estimate: s
depends_on: [STORY-034]
---

## User story

As an **internal evaluator**, I want to **respond to a vendor's clarification thread**, so that **the vendor receives an official answer that is logged and traceable**.

## Context

Clarification responses are part of the formal vendor communication record. All responses are system-mediated — no off-system communication is valid. Threads can have multiple exchanges.

## Acceptance criteria

- [ ] AC1: Internal evaluator can POST a response to any open clarification thread in their authorized project.
- [ ] AC2: Response is visible to the thread-raising vendor.
- [ ] AC3: Thread can have multiple response exchanges.
- [ ] AC4: Evaluator can mark the thread as RESOLVED.

## Governance and business rules

- All responses are system-mediated; no off-system communication is valid.
- **Audit:** Each response logged with evaluator identity, thread ID, and timestamp.

## Out of scope for this story

- Promoting the response to FAQ (STORY-037).

## Test notes

Verify vendor can see evaluator response. Verify RESOLVED state transition.
