---
id: STORY-010
epic: EPIC-02
feature: FEAT-04
title: Publish framework version
status: draft
priority: must-have
estimate: s
depends_on: [STORY-009, STORY-012, STORY-016, STORY-020]
---

## User story

As a **System Administrator**, I want to **publish a draft framework version**, so that **it becomes available for binding to projects and is permanently locked against further edits**.

## Context

Publishing is the one-way transition from DRAFT to PUBLISHED. Once published, the version is immutable — no layer, action, or question can be added, edited, or deleted. The BRD requires that questions are "editable only via template versions, never inside a live project."

## Acceptance criteria

- [ ] AC1: PATCH /framework-versions/{id}/publish transitions status to PUBLISHED.
- [ ] AC2: Publish is rejected if the version has no layers configured.
- [ ] AC3: Publish is rejected if any layer has no actions.
- [ ] AC4: Publish is rejected if layer weights do not sum to 100%.
- [ ] AC5: Publish is rejected if any layer's action weights do not sum to 100%.
- [ ] AC6: After publishing, PUT/DELETE on layers, actions, or questions returns 400.
- [ ] AC7: Only FRAMEWORK_MANAGE users can publish.

## Governance and business rules

- DRAFT → PUBLISHED is irreversible. No rollback, no unpublish.
- **Audit:** Publish action logged with approver identity, version ID, timestamp, and effective date.

## Out of scope for this story

- Binding to a project (STORY-002).

## Test notes

Verify publish blocked with missing layers. Verify weight validation. Verify subsequent edit attempts return 400 post-publish.
