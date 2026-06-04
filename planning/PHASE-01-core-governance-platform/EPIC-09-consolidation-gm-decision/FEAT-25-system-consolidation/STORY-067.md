---
id: STORY-067
epic: EPIC-09
feature: FEAT-25
title: System compiles evidence reference index at consolidation
status: draft
priority: must-have
estimate: m
depends_on: [STORY-066]
---

## User story

As the **system**, I want to **compile a complete evidence reference index at consolidation time**, so that **every score in the consolidated output is traceable to specific evidence artifacts**.

## Context

The BRD requires every decision to be traceable to specific evidence. The consolidated report must include an evidence index. This is generated automatically at consolidation.

## Acceptance criteria

- [ ] AC1: At consolidation, the system generates an evidence index listing every artifact referenced across all evaluation actions for that vendor.
- [ ] AC2: Each index entry links artifact ID, artifact name, question ID, action ID, and layer.
- [ ] AC3: The index is stored as part of the consolidated evaluation record.
- [ ] AC4: The index is accessible via GET /evaluation/{vendorId}/consolidation.

## Governance and business rules

- Evidence index is system-generated and immutable.
- **Audit:** Index generation logged as part of consolidation event.

## Out of scope for this story

- PDF report generation (STORY-076).

## Test notes

Complete evaluation with multiple evidence artifacts across layers — trigger consolidation — verify evidence index contains all referenced artifacts.
