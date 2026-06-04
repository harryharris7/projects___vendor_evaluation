---
id: STORY-057
epic: EPIC-07
feature: FEAT-21
title: Version evidence artifact on re-upload
status: draft
priority: must-have
estimate: m
depends_on: [STORY-056]
---

## User story

As an **internal evaluator**, I want to **upload a new version of an existing evidence artifact**, so that **updated documents are tracked without overwriting the original**.

## Context

The BRD states: "New evidence can only be added as a new version." Replacing a file in-place is prohibited. Every version is retained. Evaluation answers linked to a specific version remain linked to that exact version.

## Acceptance criteria

- [ ] AC1: POST /evidence/{id}/versions uploads a new version of an artifact.
- [ ] AC2: The original version is retained and unchanged.
- [ ] AC3: GET /evidence/{id}/versions returns the full version history.
- [ ] AC4: Evaluation answer links specify which version they reference.
- [ ] AC5: The latest version is the default when displaying the artifact.

## Governance and business rules

- Versions are immutable once created — no overwrite of a version.
- **Audit:** New version upload logged with uploader identity, artifact ID, version number, and timestamp.

## Out of scope for this story

- Deletion prevention of referenced artifacts (STORY-058).

## Test notes

Upload artifact — re-upload as new version — verify two versions exist. Verify original version still retrievable unchanged.
