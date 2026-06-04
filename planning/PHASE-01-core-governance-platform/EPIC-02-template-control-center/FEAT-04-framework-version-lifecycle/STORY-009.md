---
id: STORY-009
epic: EPIC-02
feature: FEAT-04
title: Create draft framework version
status: draft
priority: must-have
estimate: s
depends_on: []
---

## User story

As a **System Administrator**, I want to **create a new draft framework version with a title, code, and description**, so that **I can configure layers, actions, and questions before publishing**.

## Context

Framework versions are the versioned evaluation templates. A draft version is fully editable. Once published it becomes immutable. Each project binds to exactly one published version. No live project questions can ever be changed — only future projects see new versions.

## Acceptance criteria

- [ ] AC1: POST /framework-versions creates a version in DRAFT status with title, code, and description.
- [ ] AC2: Only users with FRAMEWORK_MANAGE permission can create versions.
- [ ] AC3: Version code must be unique across all versions.
- [ ] AC4: Created version appears in GET /framework-versions with DRAFT status.

## Governance and business rules

- Draft versions are fully mutable — layers, actions, and questions can be added, edited, or deleted.
- **Audit:** Version creation logged with creator identity, version ID, and timestamp.

## Out of scope for this story

- Adding layers/actions/questions (STORY-012 onward).
- Publishing the version (STORY-010).

## Test notes

Verify 403 without FRAMEWORK_MANAGE. Verify 409 for duplicate code. Verify status = DRAFT in response.
