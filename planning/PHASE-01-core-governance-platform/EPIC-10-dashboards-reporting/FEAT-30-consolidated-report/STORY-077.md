---
id: STORY-077
epic: EPIC-10
feature: FEAT-30
title: Include question-level appendix in audit drill-down report
status: draft
priority: should-have
estimate: m
depends_on: [STORY-076]
---

## User story

As an **auditor**, I want the **consolidated report to include a question-level appendix showing every question, answer, evidence citation, and reviewer for each action**, so that **I can drill down to granular detail during audit or dispute defence**.

## Context

The Addendum states: "Question-level detail is available in an appendix or drill-down view for audit and dispute defense, not for executive summary by default."

## Acceptance criteria

- [ ] AC1: PDF report appendix lists each action → question → answer → evidence citation → primary evaluator → secondary evaluator.
- [ ] AC2: Contradiction records (if any) are included with resolution notes.
- [ ] AC3: Appendix is included as a separate section or chapter in the PDF.
- [ ] AC4: Appendix is generated automatically from evaluation data.

## Governance and business rules

- Appendix is auto-generated — no manual assembly.
- **Audit:** Report generation already logged in STORY-076.

## Out of scope for this story

- Interactive web-based drill-down (future enhancement).

## Test notes

Generate report — verify appendix contains question-level detail. Verify contradiction records appear with resolution notes.
