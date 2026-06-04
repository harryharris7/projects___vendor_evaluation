---
id: STORY-064
epic: EPIC-08
feature: FEAT-24
title: Acknowledge and close committee comment
status: draft
priority: must-have
estimate: s
depends_on: [STORY-062]
---

## User story

As an **internal evaluator**, I want to **acknowledge and close a committee comment**, so that **the comment reaches a terminal state and is no longer blocking consolidation**.

## Context

The BRD states comments "must be addressed and closed." The Issue Closure Log requires a mandatory resolution record. Closure does not mean agreement — it means the concern has been acknowledged and a response recorded.

## Acceptance criteria

- [ ] AC1: PATCH /observations/{id}/close with a mandatory closure note transitions the observation to CLOSED.
- [ ] AC2: Closure requires a non-empty resolution note.
- [ ] AC3: Closed observations remain visible for audit but are no longer OPEN.
- [ ] AC4: Only internal evaluators (not vendors) can close observations.
- [ ] AC5: Committee member can see that their observation has been closed with the resolution note.

## Governance and business rules

- "Closure does not equal agreement, only acknowledgement." — BRD Section 3.4.
- Closure note is immutable once recorded.
- **Audit:** Closure event logged with evaluator identity, observation ID, resolution note, and timestamp.

## Out of scope for this story

- Blocking consolidation on open comments (STORY-065).

## Test notes

Close observation without note — verify 400. Close with note — verify status = CLOSED. Verify committee member sees closure note.
