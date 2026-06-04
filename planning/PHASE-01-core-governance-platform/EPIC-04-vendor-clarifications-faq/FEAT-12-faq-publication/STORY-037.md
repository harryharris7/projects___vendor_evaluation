---
id: STORY-037
epic: EPIC-04
feature: FEAT-12
title: Promote approved clarification to FAQ
status: draft
priority: must-have
estimate: s
depends_on: [STORY-035]
---

## User story

As an **internal evaluator**, I want to **promote a sanitized clarification response to the FAQ**, so that **all vendors receive the same information and no vendor gains an information advantage**.

## Context

The BRD requires information symmetry. Approved FAQ answers are visible to all vendors. Publication requires explicit approval — no automatic exposure. The answer must be sanitized (stripped of any vendor-identifying content) before publication.

## Acceptance criteria

- [ ] AC1: Evaluator can submit a clarification thread for FAQ promotion with a sanitized question and answer text.
- [ ] AC2: FAQ item is created in PENDING_APPROVAL state.
- [ ] AC3: An authorized approver can approve the FAQ item, transitioning it to PUBLISHED.
- [ ] AC4: Rejected FAQ items are returned to DRAFT with a reason.
- [ ] AC5: Published FAQ items are visible to all vendors in the project.

## Governance and business rules

- FAQ items must be vendor-neutral (no vendor-specific tailoring).
- Publication requires explicit human approval — no auto-publish.
- **Audit:** FAQ approval and publication logged with approver identity, FAQ item ID, and timestamp.

## Out of scope for this story

- Vendor FAQ display (STORY-038).

## Test notes

Promote a clarification — verify PENDING_APPROVAL state. Approve — verify PUBLISHED. Verify sanitized text (no vendor name) in published item.
