---
id: STORY-031
epic: EPIC-03
feature: FEAT-10
title: Version vendor submission on each save
status: draft
priority: must-have
estimate: m
depends_on: [STORY-030]
---

## User story

As the **system**, I want to **create a new version of the vendor's submission each time answers are saved**, so that **the full edit history is preserved and no data is ever overwritten**.

## Context

The BRD states: "Submissions are versioned." Every save creates an immutable snapshot of the answers at that point in time. All prior versions are retained and accessible for audit.

## Acceptance criteria

- [ ] AC1: Each save operation creates a new submission version record with a version number and timestamp.
- [ ] AC2: All prior versions are retained and accessible (read-only) to internal users for audit.
- [ ] AC3: The current version is always the most recent save.
- [ ] AC4: Versions are never deleted.

## Governance and business rules

- Submission versions are immutable snapshots — no retroactive edits to a prior version.
- **Audit:** Version creation logged with vendor ID, version number, and timestamp.

## Out of scope for this story

- Deadline enforcement (STORY-032).

## Test notes

Save answers twice — verify two distinct version records exist with incrementing version numbers. Verify prior version is read-only.
