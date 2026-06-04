---
id: STORY-058
epic: EPIC-07
feature: FEAT-21
title: Prevent deletion of referenced evidence artifact
status: draft
priority: must-have
estimate: s
depends_on: [STORY-056, STORY-052]
---

## User story

As the **system**, I want to **reject deletion of any evidence artifact that is referenced by at least one evaluation answer**, so that **traceability is never broken**.

## Context

The BRD states: "Evidence Artifact — Cannot be deleted once referenced." This is an unconditional rule. Once an artifact is linked to any evaluation answer, it must persist indefinitely.

## Acceptance criteria

- [ ] AC1: DELETE /evidence/{id} returns 400 if the artifact is referenced by any evaluation answer.
- [ ] AC2: Error response identifies the artifact as "referenced and protected".
- [ ] AC3: Unreferenced artifacts can be deleted by authorized users.
- [ ] AC4: This protection applies even to SYSTEM_ADMIN — no backdoor delete.

## Governance and business rules

- "Cannot be deleted once referenced." — no exceptions, no admin bypass.
- **Audit:** Deletion attempt on referenced artifact logged with user identity, artifact ID, and rejection reason.

## Out of scope for this story

- Evidence referenced by locked evaluations (STORY-059).

## Test notes

Reference an artifact in an answer — attempt delete — verify 400. Delete an unreferenced artifact — verify 200. Verify SYSTEM_ADMIN also blocked.
