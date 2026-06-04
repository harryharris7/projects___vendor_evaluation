---
id: STORY-061
epic: EPIC-07
feature: FEAT-22
title: AI companion highlights relevant evidence sections (non-scoring)
status: draft
priority: should-have
estimate: l
depends_on: [STORY-060, STORY-085]
---

## User story

As a **Primary Evaluator**, I want the **AI companion to highlight sections of the vendor's evidence that are likely relevant to the current question**, so that **I can locate relevant content faster without the AI making any scoring recommendation**.

## Context

The Addendum states: "The AI companion may highlight likely relevant documents/sections to reduce accidental misses, but must not recommend scores." This is a should-have assistive feature, not a must-have.

## Acceptance criteria

- [ ] AC1: AI companion suggests relevant evidence sections when a question is active.
- [ ] AC2: AI does not recommend a score or evaluation conclusion.
- [ ] AC3: AI suggestions are clearly labeled as "suggested by AI — verify independently."
- [ ] AC4: Evaluator can dismiss AI suggestions.
- [ ] AC5: If AI is unavailable, the side panel still works without AI highlights (graceful degradation).

## Governance and business rules

- AI is read-only and non-decisional — highlights are advisory only.
- **Audit:** AI highlight interactions are logged per STORY-087.

## Out of scope for this story

- AI scoring recommendations (explicitly prohibited by BRD).

## Test notes

Activate AI — open question — verify highlights appear with "suggested by AI" label. Disable AI — verify panel still functions. Verify no score recommendation in AI output.
