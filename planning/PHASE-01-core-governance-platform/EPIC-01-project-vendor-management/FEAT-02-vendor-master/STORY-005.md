---
id: STORY-005
epic: EPIC-01
feature: FEAT-02
title: Create vendor master record
status: draft
priority: must-have
estimate: s
depends_on: []
---

## User story

As an **authorized internal user**, I want to **create a vendor master record with contact details**, so that **the vendor identity exists independently of any project and can be invited to multiple evaluations**.

## Context

The BRD defines Vendor as a master entity independent of projects. Vendor records retain historical evaluation data across projects. A vendor master record is a prerequisite for inviting a vendor to any project.

## Acceptance criteria

- [ ] AC1: POST /vendors accepts name, contact person, email, phone, address, and website and returns the created vendor record.
- [ ] AC2: Vendor creation is rejected if name or email is blank.
- [ ] AC3: Only users with VENDOR_CREATE permission can create vendors.
- [ ] AC4: Created vendor appears in GET /vendors list.

## Governance and business rules

- Vendor master records are global and project-independent.
- **Audit:** Vendor creation is logged with creator identity and vendor ID.

## Out of scope for this story

- Inviting the vendor to a project (STORY-007).

## Test notes

Verify POST /vendors returns 201. Verify 400 for missing name/email. Verify 403 without VENDOR_CREATE permission.
