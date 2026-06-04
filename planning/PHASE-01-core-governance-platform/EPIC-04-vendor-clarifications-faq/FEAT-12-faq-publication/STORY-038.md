---
id: STORY-038
epic: EPIC-04
feature: FEAT-12
title: Display published FAQ to all vendors
status: draft
priority: must-have
estimate: s
depends_on: [STORY-037]
---

## User story

As a **Vendor Authorized Representative**, I want to **view the shared FAQ for my project**, so that **I have equal access to all approved information published to the vendor community**.

## Context

FAQ is the only permitted cross-vendor shared state. All vendors in the same project see the same FAQ list. No vendor-specific tailoring is allowed.

## Acceptance criteria

- [ ] AC1: GET /vendor-portal/faq returns all PUBLISHED FAQ items for the vendor's project.
- [ ] AC2: All vendors in the same project see the same FAQ list.
- [ ] AC3: PENDING_APPROVAL or REJECTED FAQ items are not returned.
- [ ] AC4: FAQ items are read-only to vendors.

## Governance and business rules

- FAQ is the only permitted cross-vendor shared state.
- No vendor-specific tailoring; all vendors receive identical content.
- **Audit:** FAQ item publication (STORY-037) covers the audit requirement; vendor FAQ reads are not individually audited.

## Out of scope for this story

- Any mechanism for vendors to submit to FAQ directly.

## Test notes

Vendor A and Vendor B both call GET /vendor-portal/faq — verify identical PUBLISHED items returned. Verify PENDING items excluded.
