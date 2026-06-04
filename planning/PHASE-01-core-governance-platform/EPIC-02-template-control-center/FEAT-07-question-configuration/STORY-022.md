---
id: STORY-022
epic: EPIC-02
feature: FEAT-07
title: Edit question in draft framework
status: draft
priority: must-have
estimate: xs
depends_on: [STORY-020]
---

## User story

As a **System Administrator**, I want to **edit a question's text, type, intent, or scoring guidance in a draft framework**, so that **I can refine questions before publishing**.

## Context

All question edits must be blocked once the framework version is PUBLISHED. Questions in a live project are frozen.

## Acceptance criteria

- [ ] AC1: PUT /questions/{id} updates question fields.
- [ ] AC2: Edit rejected if framework version is PUBLISHED.
- [ ] AC3: Only FRAMEWORK_MANAGE users can edit questions.

## Governance and business rules

- PUBLISHED questions are immutable.
- **Audit:** Question edit logged with admin identity, question ID, and changed fields.

## Out of scope for this story

- Changing question type after options have been added requires removing options first — handled as a separate UX concern.

## Test notes

Verify edit on DRAFT. Verify 400 on PUBLISHED.
