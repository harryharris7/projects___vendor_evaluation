---
id: STORY-033
epic: EPIC-03
feature: FEAT-10
title: Auto-link submission response as evidence artifact
status: draft
priority: must-have
estimate: m
depends_on: [STORY-030, STORY-056]
---

## User story

As the **system**, I want to **automatically create an Evidence Artifact for each questionnaire response at submission time**, so that **all vendor-provided information is traceable and evidence-linked throughout the evaluation**.

## Context

The BRD states: "Each response is an Evidence Artifact automatically linked to Project, Vendor, Relevant evaluation layer (if applicable)." This is mandatory for evaluation evidence traceability.

## Acceptance criteria

- [ ] AC1: On submission, each questionnaire response generates a linked EvidenceArtifact record.
- [ ] AC2: Each artifact is linked to the project, vendor, and the relevant evaluation layer where applicable.
- [ ] AC3: File upload responses link the uploaded file as the artifact.
- [ ] AC4: Text/select/numeric responses link the answer content as the artifact.
- [ ] AC5: Artifacts created at submission cannot be deleted.

## Governance and business rules

- Evidence artifacts created here are subject to evidence immutability rules (STORY-058).
- **Audit:** Artifact creation logged with vendor ID, question ID, artifact ID, and timestamp.

## Out of scope for this story

- Evaluator evidence linking during scoring (EPIC-06).

## Test notes

Submit questionnaire — verify N evidence artifacts created (one per question). Verify each is linked to project, vendor, and layer.
