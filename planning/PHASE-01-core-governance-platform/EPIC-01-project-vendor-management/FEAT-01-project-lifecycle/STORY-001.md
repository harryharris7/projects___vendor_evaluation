---
id: STORY-001
epic: EPIC-01
feature: FEAT-01
title: Create project with metadata
status: draft
priority: must-have
estimate: s
depends_on: []
---

## User story

As a **System Administrator**, I want to **create a new project with metadata (name, description, reference code)**, so that **the project exists as a container ready for vendor invitation and evaluation**.

## Context

A Project is the top-level evaluation container. One project holds multiple vendors and is bound to a single frozen framework version. The BRD defines the project lifecycle as Draft → Active (one-way). No vendors can be invited and no evaluation can begin until the project is active.

## Acceptance criteria

- [ ] AC1: POST /projects accepts name, description, and reference code and returns the created project with status DRAFT.
- [ ] AC2: Created project is visible in the project list to authorized users.
- [ ] AC3: Project creation is rejected if name is blank.
- [ ] AC4: Only users with PROJECT_CREATE permission can create a project.

## Governance and business rules

- Project is created in DRAFT state only — no other initial state is valid.
- **Audit:** Project creation is logged as an immutable audit event capturing creator identity, role, timestamp, and project ID.

## Out of scope for this story

- Framework version binding (STORY-002).
- Vendor invitation (STORY-007).
- Project activation (STORY-003).

## Test notes

Verify POST /projects returns 201 with DRAFT status. Verify 403 for users without PROJECT_CREATE. Verify 400 for missing name.
