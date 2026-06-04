---
id: STORY-086
epic: EPIC-12
feature: FEAT-36
title: AI responds with source-referenced evidence summary
status: draft
priority: must-have
estimate: m
depends_on: [STORY-085]
---

## User story

As a **Primary Evaluator**, I want **AI responses to include explicit source references to specific evidence artifacts and sections**, so that **I can verify the AI's output against the original documents**.

## Context

The BRD requires AI to be explainable: "source references required." Every AI response must be traceable to the evidence it read. No unsourced statements.

## Acceptance criteria

- [ ] AC1: Every AI response includes a list of source references: artifactId, artifactName, page/section (where applicable).
- [ ] AC2: Source references are clickable/linkable to the evidence surface UI (STORY-060).
- [ ] AC3: If the AI cannot find relevant evidence, it states "No relevant evidence found" rather than hallucinating.
- [ ] AC4: AI never cites evidence outside the scoped vendor/project.

## Governance and business rules

- AI explainability is mandatory — no black-box responses.
- **Audit:** Source references are part of the logged AI interaction (STORY-087).

## Out of scope for this story

- AI flagging missing data (future enhancement).

## Test notes

Ask AI about a topic covered in uploaded evidence — verify source refs present. Ask about topic not in evidence — verify "no relevant evidence" response. Verify no cross-vendor evidence leakage.
