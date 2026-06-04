---
id: STORY-007
epic: EPIC-01
feature: FEAT-03
title: Invite vendor to project
status: draft
priority: must-have
estimate: s
depends_on: [STORY-003, STORY-005]
---

## User story

As an **authorized internal user**, I want to **invite a vendor to an active project**, so that **a project-vendor participation record is created and the vendor can be granted access**.

## Context

Inviting a vendor creates a Project-Vendor Instance — the entity that all evaluations, evidence, and communications attach to. The invitation is immutable once created. The BRD states vendors cannot see each other; this isolation begins at invitation.

## Acceptance criteria

- [ ] AC1: POST /projects/{id}/vendors accepts a vendorId and creates a ProjectVendor record in NOT_INVITED → INVITED state.
- [ ] AC2: Invitation is rejected if the project is not ACTIVE.
- [ ] AC3: A vendor cannot be invited twice to the same project.
- [ ] AC4: Only users with PROJECT_UPDATE permission can invite vendors.
- [ ] AC5: The invitation record is returned in GET /projects/{id}/vendors.

## Governance and business rules

- Invitation state transition NOT_INVITED → INVITED is one-way at this stage.
- Invitation record is immutable once created (cannot be edited).
- **Audit:** Invitation is logged with inviter identity, vendor ID, project ID, and timestamp. This audit record is itself immutable.

## Out of scope for this story

- Magic link generation (STORY-024).
- Vendor data isolation enforcement (STORY-008).

## Test notes

Verify 400 if project is DRAFT. Verify 409 if vendor already invited. Verify invitation appears in project vendor list.
