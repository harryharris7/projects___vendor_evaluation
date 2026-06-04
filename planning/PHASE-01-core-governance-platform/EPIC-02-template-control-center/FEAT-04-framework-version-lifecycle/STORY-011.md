---
id: STORY-011
epic: EPIC-02
feature: FEAT-04
title: List published framework versions for project binding
status: draft
priority: must-have
estimate: xs
depends_on: [STORY-010]
---

## User story

As an **authorized internal user**, I want to **see the list of published framework versions**, so that **I can select one to bind to a project**.

## Context

Only PUBLISHED versions are eligible for binding to a project. DRAFT versions must not appear in the binding picker, as binding to an in-progress template would violate the frozen-version governance rule.

## Acceptance criteria

- [ ] AC1: GET /framework-versions/published returns only PUBLISHED versions.
- [ ] AC2: DRAFT versions do not appear in this list.
- [ ] AC3: Only PROJECT_BIND_FRAMEWORK or PROJECT_UPDATE permission required to view this list.

## Governance and business rules

- Published versions are immutable; the list is a read-only reference.
- **Audit:** No individual audit event required for list reads.

## Out of scope for this story

- The binding action itself (STORY-002).

## Test notes

Seed one DRAFT and one PUBLISHED version; verify only PUBLISHED appears.
