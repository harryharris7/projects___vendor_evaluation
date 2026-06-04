---
id: STORY-082
epic: EPIC-11
feature: FEAT-34
title: Log question-level answering and review events
status: draft
priority: must-have
estimate: m
depends_on: [STORY-080, STORY-047]
---

## User story

As the **system**, I want to **log every question-level event (who answered, who reviewed, what evidence was cited, all revisions) as immutable audit records**, so that **the question-level audit trail is exportable for dispute defence**.

## Context

The Addendum states: "The system shall log at question level: who answered, who reviewed, what evidence was cited, timestamps, and all revisions. This log must be exportable in the Audit & Traceability Report."

## Acceptance criteria

- [ ] AC1: Each question answer creates an audit event with: questionId, evaluatorId, answerValue, evidenceArtifactIds, timestamp.
- [ ] AC2: Each answer revision creates a new audit event (not an update to the original).
- [ ] AC3: Secondary review actions (approve, return, flag contradiction) at question level are logged.
- [ ] AC4: All question-level events are queryable by actionId and vendorId.

## Governance and business rules

- Question-level audit records are append-only and immutable.
- **Audit:** This IS the question-level audit system.

## Out of scope for this story

- Audit report export (STORY-078).

## Test notes

Answer 3 questions — revise one — verify 4 audit events created. Submit for review — secondary approves — verify review events logged. Query by actionId — verify correct events returned.
