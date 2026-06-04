---
id: STORY-078
epic: EPIC-10
feature: FEAT-31
title: Export complete audit and traceability report
status: draft
priority: must-have
estimate: m
depends_on: [STORY-080, STORY-082]
---

## User story

As a **System Administrator / auditor**, I want to **export a complete audit and traceability report covering all actions, score timestamps, evidence usage, role-based actions, lock events, and question-level audit trail**, so that **the report can be used for compliance review and dispute defence**.

## Context

The BRD defines the Audit & Traceability Report as containing: complete action log, score timestamps, evidence usage, role-based actions, lock events. The Addendum adds question-level audit detail.

## Acceptance criteria

- [ ] AC1: GET /reports/audit/{projectId} generates a structured audit report per project.
- [ ] AC2: Report includes every logged event: state transitions, scores, evidence uploads, lock events, user actions.
- [ ] AC3: Question-level detail included: who answered, who reviewed, evidence cited, all revisions, timestamps.
- [ ] AC4: Export format: JSON or CSV for structured processing, PDF for human review.
- [ ] AC5: Only SYSTEM_ADMIN or authorized audit roles can export.

## Governance and business rules

- Audit report content is read-only from the audit log — no modification.
- **Audit:** Audit report export logged with requesting identity.

## Out of scope for this story

- Real-time audit log viewing (separate admin UI concern).

## Test notes

Run full evaluation lifecycle — generate audit report — verify all events present. Verify 403 for non-admin roles.
