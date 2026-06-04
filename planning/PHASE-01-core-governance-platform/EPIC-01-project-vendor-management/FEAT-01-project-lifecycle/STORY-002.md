---
id: STORY-002
epic: EPIC-01
feature: FEAT-01
title: Bind published framework version to project
status: draft
priority: must-have
estimate: s
depends_on: [STORY-001, STORY-011]
---

## User story

As an **authorized internal user**, I want to **bind a published framework version to a project**, so that **the project has a fixed evaluation structure before it is activated**.

## Context

Each project must be bound to exactly one frozen framework version. Once the project is activated the framework version is frozen and cannot be changed. Binding is a prerequisite for activation.

## Acceptance criteria

- [ ] AC1: PATCH /projects/{id}/framework accepts a published frameworkVersionId and binds it to the project.
- [ ] AC2: Binding is rejected if the framework version status is not PUBLISHED.
- [ ] AC3: Binding is rejected if the project status is not DRAFT.
- [ ] AC4: Only users with PROJECT_BIND_FRAMEWORK permission can bind.
- [ ] AC5: The bound framework version ID is returned in GET /projects/{id}.

## Governance and business rules

- Only PUBLISHED framework versions may be bound.
- Binding on an ACTIVE project is rejected — framework is frozen at activation.
- **Audit:** Binding action is logged with user identity, project ID, and framework version ID.

## Out of scope for this story

- Activating the project (STORY-003).
- Creating or publishing the framework version (EPIC-02).

## Test notes

Verify PATCH succeeds for DRAFT project + PUBLISHED framework. Verify 400 for DRAFT framework. Verify 400 if project is already ACTIVE.
