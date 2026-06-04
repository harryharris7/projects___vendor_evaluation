---
id: STORY-085
epic: EPIC-12
feature: FEAT-36
title: Evaluator asks AI companion about uploaded evidence
status: draft
priority: must-have
estimate: l
depends_on: [STORY-056]
---

## User story

As a **Primary Evaluator**, I want to **ask the AI companion questions about uploaded evidence artifacts**, so that **I can quickly locate relevant information in vendor submissions without manually reading every document**.

## Context

The BRD states AI may: "Read uploaded evidence, answer evaluator questions contextually, summarize and cross-reference information, flag missing or inconsistent data." AI must never: "Assign scores, recommend vendors, communicate externally, modify evaluation data."

## Acceptance criteria

- [ ] AC1: POST /ai/query accepts a question text and a context scope (vendor ID, project ID, optional artifact IDs).
- [ ] AC2: AI reads the scoped evidence artifacts and returns a contextual answer.
- [ ] AC3: AI response includes source references (artifact ID, page/section).
- [ ] AC4: AI does not include any score recommendation or vendor preference in its response.
- [ ] AC5: Only internal evaluators can use the AI companion.
- [ ] AC6: AI response is labeled as "AI-generated — verify independently."

## Governance and business rules

- AI is read-only — it cannot write to evaluation records.
- AI is non-decisional — no score or recommendation output.
- **Audit:** Every AI query is logged per STORY-087.

## Out of scope for this story

- AI highlighting in the evidence panel (STORY-061).

## Test notes

Upload evidence — ask AI about it — verify contextual response with source refs. Verify response contains no score recommendation. Verify vendors cannot access AI endpoint (403).
