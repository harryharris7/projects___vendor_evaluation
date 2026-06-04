---
id: STORY-056
epic: EPIC-07
feature: FEAT-21
title: Upload evidence artifact
status: draft
priority: must-have
estimate: m
depends_on: []
---

## User story

As an **internal evaluator**, I want to **upload an evidence artifact (file, meeting record, email export, drawing) and associate it with a vendor and project**, so that **the artifact is available for linking to evaluation answers**.

## Context

Evidence Artifacts are the foundational traceability unit. Every evaluation answer must link to at least one artifact. Artifacts are versioned and cannot be deleted once referenced. The BRD lists supported types: files, emails, meeting records, drawings.

## Acceptance criteria

- [ ] AC1: POST /evidence accepts a file and metadata (type, description, vendor ID, project ID) and returns an artifact ID.
- [ ] AC2: Supported types: PDF, DOCX, XLSX, image formats, DWG (configurable).
- [ ] AC3: Artifact is stored encrypted at rest.
- [ ] AC4: Only internal evaluators can upload evidence artifacts.
- [ ] AC5: Artifact is retrievable via GET /evidence/{id} by authorized users.

## Governance and business rules

- Evidence artifacts are project-and-vendor-scoped.
- **Audit:** Upload logged with uploader identity, artifact ID, file name, size, vendor ID, project ID, and timestamp.

## Out of scope for this story

- Versioning on re-upload (STORY-057).
- Deletion prevention (STORY-058).

## Test notes

Upload PDF — verify 201 and artifact ID returned. Verify artifact stored and retrievable. Verify vendor cannot upload evidence directly (only via questionnaire STORY-029).
