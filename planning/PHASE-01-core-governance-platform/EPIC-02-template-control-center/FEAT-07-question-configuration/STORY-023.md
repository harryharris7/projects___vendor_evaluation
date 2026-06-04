---
id: STORY-023
epic: EPIC-02
feature: FEAT-07
title: Delete question from draft framework
status: draft
priority: must-have
estimate: xs
depends_on: [STORY-020]
---

## User story

As a **System Administrator**, I want to **delete a question from a draft framework action**, so that **I can remove questions added in error**.

## Context

Deletion of questions is only permitted in DRAFT status. Deleting a question also removes its options.

## Acceptance criteria

- [ ] AC1: DELETE /questions/{id} removes the question and its options.
- [ ] AC2: Delete rejected if framework version is PUBLISHED.
- [ ] AC3: Only FRAMEWORK_MANAGE users can delete questions.

## Governance and business rules

- Deletion cascades to options.
- **Audit:** Question deletion logged with admin identity and question ID.

## Out of scope for this story

- Deleting an action (STORY-018).

## Test notes

Verify cascade to options. Verify 400 on PUBLISHED version.
