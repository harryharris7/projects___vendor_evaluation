---
id: STORY-015
epic: EPIC-02
feature: FEAT-05
title: Enforce layer weight sum constraint at publish
status: draft
priority: must-have
estimate: s
depends_on: [STORY-010, STORY-012]
---

## User story

As the **system**, I want to **reject a publish attempt when layer weights do not sum to exactly 100%**, so that **the weighted scoring model is always mathematically valid**.

## Context

The evaluation framework uses weighted layers to compute consolidated scores. If weights do not sum to 100%, the consolidation engine produces incorrect results. This is a hard validation gate at publish time.

## Acceptance criteria

- [ ] AC1: Publish is rejected with a clear error if layer weights sum to less than or more than 100%.
- [ ] AC2: Error response identifies which layers are misconfigured.
- [ ] AC3: The UI weight bar shows real-time visual feedback of current weight sum (green when 100%, red otherwise).

## Governance and business rules

- Weight validation is enforced server-side at publish; UI feedback is supplementary.
- **Audit:** Failed publish attempts due to weight errors are logged.

## Out of scope for this story

- Action weight validation per layer (STORY-019).

## Test notes

Seed layers summing to 90% — verify publish returns 400 with error detail. Seed layers summing to 100% — verify publish succeeds.
