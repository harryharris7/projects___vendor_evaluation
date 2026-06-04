---
id: STORY-003
epic: EPIC-01
feature: FEAT-01
title: Activate project
status: draft
priority: must-have
estimate: s
depends_on: [STORY-002]
---

## User story

As an **authorized internal user**, I want to **activate a project**, so that **vendor invitations can begin and the framework version is permanently frozen**.

## Context

Activation is the one-way state transition from DRAFT to ACTIVE. Once active, the framework version cannot change, and no further project configuration is permitted. The BRD states this transition is irreversible.

## Acceptance criteria

- [ ] AC1: PATCH /projects/{id}/activate transitions project from DRAFT to ACTIVE.
- [ ] AC2: Activation is rejected if no framework version is bound to the project.
- [ ] AC3: Activation is rejected if project is already ACTIVE.
- [ ] AC4: Only users with PROJECT_ACTIVATE permission can activate.
- [ ] AC5: GET /projects/{id} returns status ACTIVE after activation.

## Governance and business rules

- DRAFT → ACTIVE is a one-way transition; no rollback.
- Framework version is frozen at the moment of activation.
- **Audit:** Activation is logged with user identity, project ID, previous state, new state, and timestamp.

## Out of scope for this story

- Inviting vendors (STORY-007) — that follows activation.

## Test notes

Verify 400 if no framework bound. Verify 400 if already ACTIVE. Verify that attempting PATCH /framework after activation returns 400.
