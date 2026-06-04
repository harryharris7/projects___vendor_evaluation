---
id: STORY-066
epic: EPIC-09
feature: FEAT-25
title: System aggregates weighted scores after L4 lock
status: draft
priority: must-have
estimate: l
depends_on: [STORY-045, STORY-065]
---

## User story

As the **system**, I want to **automatically aggregate all layer scores using the predefined framework weights after Layer-4 is locked**, so that **a consolidated evaluation score is produced without any manual calculation**.

## Context

The BRD states: "Actor: System (automated). Aggregate scores using predefined weights. No manual aggregation allowed." The consolidation uses the weights defined in the frozen framework version. It is triggered automatically when L4 locks and all committee comments are closed.

## Acceptance criteria

- [ ] AC1: When L4 is locked for a vendor and all committee comments are CLOSED, the system automatically runs consolidation.
- [ ] AC2: Consolidation applies the framework layer weights to compute a weighted total score per vendor.
- [ ] AC3: Consolidation applies action weights within each layer.
- [ ] AC4: Vendor status transitions to EVALUATION_CONSOLIDATED.
- [ ] AC5: Consolidated score is read-only — no manual adjustment possible.
- [ ] AC6: No admin endpoint exists to override the consolidated score.

## Governance and business rules

- Manual aggregation is explicitly prohibited.
- Consolidated score is immutable.
- **Audit:** Consolidation event logged with vendor ID, project ID, consolidated score, weight configuration used, and timestamp.

## Out of scope for this story

- Evidence index compilation (STORY-067).
- GM dashboard display (STORY-068).

## Test notes

Lock L4 for vendor — verify auto-consolidation triggers. Verify score matches manual weight calculation. Verify no PUT endpoint exists for score.
