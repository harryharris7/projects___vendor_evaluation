---
id: STORY-088
epic: EPIC-12
feature: FEAT-38
title: System remains fully functional when AI is unavailable
status: draft
priority: must-have
estimate: s
depends_on: [STORY-085]
---

## User story

As an **internal evaluator**, I want the **entire evaluation system to remain fully functional when the AI companion is unavailable**, so that **AI outages never block my evaluation work**.

## Context

The BRD states: "AI unavailability must not block evaluation workflows. System must degrade gracefully to manual operation. AI is assistive, not critical-path."

## Acceptance criteria

- [ ] AC1: When the AI service is unreachable, all evaluation endpoints continue to work normally.
- [ ] AC2: The evidence surface UI loads without AI highlights when AI is down.
- [ ] AC3: The AI query endpoint returns a clear "AI temporarily unavailable" message rather than a 500 error.
- [ ] AC4: No evaluation workflow (submission, scoring, locking, consolidation) depends on AI availability.
- [ ] AC5: A health check endpoint reports AI service status independently from overall system health.

## Governance and business rules

- AI is assistive, not critical-path. No workflow gate depends on AI.
- **Audit:** AI unavailability events are logged with timestamp and duration.

## Out of scope for this story

- AI failover or redundancy (infrastructure concern).

## Test notes

Stop the AI service — verify evaluation workflow works end-to-end. Verify AI query returns "unavailable" message. Verify evidence panel loads without AI highlights.
