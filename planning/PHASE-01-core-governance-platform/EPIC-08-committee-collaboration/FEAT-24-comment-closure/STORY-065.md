---
id: STORY-065
epic: EPIC-08
feature: FEAT-24
title: Block consolidation if open committee comments exist
status: draft
priority: must-have
estimate: s
depends_on: [STORY-064, STORY-066]
---

## User story

As the **system**, I want to **prevent consolidation from proceeding if any committee comment is still in OPEN state**, so that **all governance concerns are formally addressed before the evaluation is finalized**.

## Context

The BRD states: "All comments must reach terminal state before consolidation." This is a hard gate — consolidation cannot proceed while any OPEN observation exists.

## Acceptance criteria

- [ ] AC1: Consolidation attempt is rejected if any committee observation is OPEN.
- [ ] AC2: Error response lists the open observation IDs.
- [ ] AC3: Once all observations are CLOSED, consolidation proceeds normally.
- [ ] AC4: This check is server-side — UI indication is supplementary.

## Governance and business rules

- No exceptions to this gate.
- **Audit:** Consolidation block due to open comments logged with observation IDs and timestamp.

## Out of scope for this story

- Consolidation mechanics (STORY-066).

## Test notes

Leave one observation OPEN — attempt consolidation — verify 400 with observation IDs. Close all observations — retry — verify consolidation proceeds.
