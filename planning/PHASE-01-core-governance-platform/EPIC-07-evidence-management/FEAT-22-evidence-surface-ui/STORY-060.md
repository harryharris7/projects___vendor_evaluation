---
id: STORY-060
epic: EPIC-07
feature: FEAT-22
title: Display referenced evidence side-by-side during evaluation
status: draft
priority: must-have
estimate: m
depends_on: [STORY-056, STORY-047]
---

## User story

As a **Primary Evaluator**, I want to **see the vendor's referenced evidence artifacts displayed alongside the question I am answering**, so that **I can verify my answer against the source material without switching context**.

## Context

The Addendum states: "The system shall show the evaluator the exact referenced vendor artifact(s) side-by-side while answering." This is a mandatory UI control to reduce accidental misses and improve evidence alignment.

## Acceptance criteria

- [ ] AC1: When answering a question, the linked vendor evidence artifacts for that question are displayed in a side panel.
- [ ] AC2: Evaluator can open the full artifact (PDF viewer, image viewer) without navigating away.
- [ ] AC3: All versions of a referenced artifact are accessible from the side panel.
- [ ] AC4: The panel updates as the evaluator switches between questions.

## Governance and business rules

- Side-by-side view is a UI control to support evidence-bound answering; it does not replace server-side enforcement in STORY-052.
- **Audit:** Evidence view events are not individually audited at question level — audit covers linkage and answer events.

## Out of scope for this story

- AI highlight integration (STORY-061).

## Test notes

Open evaluation action — verify evidence panel loads. Switch questions — verify panel updates. Open artifact — verify rendered correctly.
