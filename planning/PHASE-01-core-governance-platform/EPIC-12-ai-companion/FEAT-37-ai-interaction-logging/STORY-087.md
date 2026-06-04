---
id: STORY-087
epic: EPIC-12
feature: FEAT-37
title: Log AI interaction — query, response, source artifacts
status: draft
priority: must-have
estimate: s
depends_on: [STORY-085]
---

## User story

As the **system**, I want to **log every AI interaction including the user query, AI response, and source artifacts referenced**, so that **AI usage is fully transparent and auditable by internal auditors**.

## Context

The BRD states: "All AI interactions must be logged: User query, AI response, Source artifacts referenced. Logs must be visible to internal auditors."

## Acceptance criteria

- [ ] AC1: Every AI query/response pair is stored in an AI interaction log.
- [ ] AC2: Log entry contains: userId, query text, response text, source artifact IDs, timestamp.
- [ ] AC3: AI interaction logs are accessible to SYSTEM_ADMIN and authorized audit roles.
- [ ] AC4: AI interaction logs are not visible on the GM dashboard (BRD exclusion).
- [ ] AC5: Logs are append-only and immutable.

## Governance and business rules

- AI transparency logs are mandatory regardless of AI usage volume.
- **Audit:** AI interaction logs are part of the audit trail.

## Out of scope for this story

- AI interaction analytics (Phase-2+).

## Test notes

Perform 3 AI queries — verify 3 log entries created with correct fields. Verify GM role cannot access AI logs. Verify SYSTEM_ADMIN can access.
