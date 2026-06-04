---
id: STORY-029
epic: EPIC-03
feature: FEAT-09
title: Vendor uploads file response to question
status: draft
priority: must-have
estimate: m
depends_on: [STORY-027]
---

## User story

As a **Vendor Authorized Representative**, I want to **upload a file in response to a FILE_UPLOAD question**, so that **I can provide supporting documents as part of my structured submission**.

## Context

File uploads per question are a supported question type in Phase-1. Each uploaded file becomes an Evidence Artifact linked to the vendor's project participation. Large documents must be supported without timeout.

## Acceptance criteria

- [ ] AC1: Vendor can upload a file against a FILE_UPLOAD question.
- [ ] AC2: Uploaded file is stored and linked to the vendor's questionnaire response.
- [ ] AC3: Large files (up to a configurable limit) are accepted without timeout.
- [ ] AC4: File is not accessible to other vendors.
- [ ] AC5: Supported file types are configurable (e.g., PDF, DOCX, XLSX, images, DWG).

## Governance and business rules

- Uploaded files become versioned Evidence Artifacts (STORY-056).
- Files are encrypted at rest.
- **Audit:** File upload logged with vendor ID, question ID, filename, file size, and timestamp.

## Out of scope for this story

- Evidence Artifact versioning lifecycle (STORY-056, STORY-057).

## Test notes

Verify file stored and linked. Verify large file uploads complete. Verify Vendor B cannot retrieve Vendor A's uploaded file.
