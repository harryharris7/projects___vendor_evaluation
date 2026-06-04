---
id: STORY-036
epic: EPIC-04
feature: FEAT-11
title: Mark clarification thread as critical
status: draft
priority: must-have
estimate: s
depends_on: [STORY-034]
---

## User story

As an **internal evaluator**, I want to **mark a clarification thread as critical**, so that **evaluation layer progression is blocked until the critical clarification is resolved**.

## Context

The BRD states clarifications "do not block unless explicitly marked critical." Marking a thread critical is a deliberate governance action — not automatic.

## Acceptance criteria

- [ ] AC1: Evaluator can mark a thread CRITICAL via PATCH /clarifications/{id}/critical.
- [ ] AC2: A critical open thread blocks the relevant layer from progressing to the next state.
- [ ] AC3: Resolving a CRITICAL thread removes the block.
- [ ] AC4: Only internal evaluators can mark threads critical.

## Governance and business rules

- Critical block is enforced server-side on layer progression.
- **Audit:** Critical flag change logged with evaluator identity, thread ID, and reason.

## Out of scope for this story

- Layer progression enforcement details (EPIC-05).

## Test notes

Mark thread critical — attempt layer progression — verify blocked. Resolve thread — retry progression — verify allowed.
