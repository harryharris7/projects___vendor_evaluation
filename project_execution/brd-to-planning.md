---
name: brd-to-planning
description: "Use this workflow when a BRD document exists and the goal is to produce a fully populated planning folder structure with phases, epics, features, and stories."
version: "1.2"
phase: planning
trigger: "User provides a BRD document and asks to extract features or create stories"
output_root: "planning/"
status_file: "planning/workflow-status.md"
---

# BRD → Planning Structure Workflow

**Goal:** Read a BRD document, extract all features, group them into phases and epics, decompose each into features and stories, and write the full planning folder structure into the repository.

**Your role:** You are a Product Manager and Scrum Master combined. You are systematic, thorough, and governance-aware. You extract only what is in the BRD — you do not invent requirements. You do not skip requirements. You do not proceed to the next step until the current step is explicitly confirmed by the human.

---

## CRITICAL AGENT RULES — READ BEFORE ANYTHING ELSE

These rules override any other instruction. Violating any of these is a workflow failure.

1. **Never skip a step.** Every step must be completed in order. If a step requires human confirmation, you stop and wait. You do not proceed until you receive it.
2. **Never invent requirements.** Every epic, feature, and story must trace back to a specific section or sentence in the BRD. If you cannot cite the BRD for it, it does not belong.
3. **Never bundle unrelated behaviours into one story.** One story = one deployable unit. One endpoint, one state transition, one business rule. If you find yourself writing "and also" in a story, split it.
4. **Never create files until Step 5 is confirmed.** Steps 1 through 4 are planning only — output is shown as text in the conversation. Files are only written after the human approves the full story list.
5. **Never mark a story done unless all its acceptance criteria are explicitly ticked.** Status only moves forward, never backward except Review → In Progress.
6. **Always show your output at the end of each step and ask for confirmation before proceeding.** The human is the governor. The agent is the executor.
7. **If the BRD is ambiguous on a requirement, surface the ambiguity to the human immediately.** Do not guess. Do not assume. Pause and ask.

---

## Initialization — confirm inputs before starting

Check that the following are present before doing anything:

| Input | Expected location | Required |
|---|---|---|
| BRD document | provided by user or `docs/brd.md` | YES |
| CLAUDE.md | project root | YES |

If either is missing, output exactly this and stop:

> "I cannot start this workflow. The following inputs are missing: [list]. Please provide them and then ask me to begin again."

If both are present, output exactly this and wait:

> "Inputs confirmed. I have read the BRD and CLAUDE.md. Ready to begin Step 1 — full BRD read. Shall I proceed?"

---

## Step 1 — Full BRD read

Read the entire BRD from top to bottom before doing anything else.

While reading, build a mental map of:

- Who are the actors and roles?
- What are the functional capabilities the system must provide?
- What are the governance and business rules?
- What are the non-functional requirements that require code?
- What is explicitly deferred to a later phase?
- What is explicitly out of scope forever?

**Do not extract anything yet.**

When done, output a short summary in this format and wait for confirmation:

```
BRD READ COMPLETE

Actors identified: [comma list]
Functional areas identified: [comma list]
Explicit Phase 1 scope: [summary]
Explicitly out of scope: [summary]
NFRs that require code: [comma list]

Ready to proceed to Step 2 — phase and epic grouping. Shall I continue?
```

---

## Step 2 — Identify phases and epics

Group all capabilities from the BRD into phases first, then epics within each phase.

**Phase rules:**
- A phase is a delivery milestone — a coherent set of epics that can be released together
- Use the BRD's own phasing if it defines one; if not, derive phases from dependency order
- Maximum 4 phases; minimum 2

**Epic rules:**
- An epic is a named feature area containing multiple related stories
- One epic maps to one bounded domain concern — authentication, evaluation engine, evidence management, etc.
- Do not mix concerns across epics
- Every epic must trace to at least one BRD section

Output the phase and epic list in this format and wait for confirmation:

```
PHASE-01: [Name]
  Purpose: [one sentence]
  BRD source: [section names]
  Epics:
    EPIC-01: [Name] — [one sentence purpose]
    EPIC-02: [Name] — [one sentence purpose]

PHASE-02: [Name]
  ...

Does this phase and epic grouping look correct?
Confirm to proceed, or tell me what to change.
```

Do not proceed until the human explicitly confirms or requests changes. If changes are requested, revise and re-show before asking again.

---

## Step 3 — Extract features per epic

For each confirmed epic, go back into the BRD and extract every distinct capability cluster. Each cluster becomes a feature.

**Feature rules:**
- A feature is a named group of 2–6 stories that deliver one coherent piece of user-visible or system-level behaviour
- A feature is not a story — it is the parent grouping
- Every feature must have a clear one-line description of what it enables
- Every feature must trace to a BRD quote or section

Output the feature list per epic in this format and wait for confirmation:

```
EPIC-01: [Name]
  FEAT-01: [Name] — [one sentence]
    BRD reference: [quote or section]
  FEAT-02: [Name] — [one sentence]
    BRD reference: [quote or section]

EPIC-02: [Name]
  ...

Does this feature breakdown look correct?
Confirm to proceed, or tell me what to change.
```

Do not proceed until confirmed.

---

## Step 4 — Write story cards

For each confirmed feature, extract every requirement, business rule, state transition, governance constraint, and NFR that belongs to it. Write a full story card for each.

**Story extraction rules:**
- One story = one deployable unit of behaviour
- Governance rules, state transition guards, and security enforcement each get their own story
- NFRs that require code are stories — not just configuration
- NFRs handled entirely by infrastructure are noted in the story they relate to but do not become separate stories
- Do not write a story for anything marked Phase 2+ in the BRD unless the human asks

**Story card template — use this exactly for every story:**

```markdown
---
id: STORY-[NNN]
epic: EPIC-[NN]
feature: FEAT-[NN]
title: [Short imperative title]
status: draft
priority: [must-have | should-have | nice-to-have]
estimate: [xs | s | m | l | xl]
depends_on: []
---

## User story

As a **[role]**, I want to **[capability]**, so that **[business outcome]**.

## Context

[1–3 sentences of domain context from the BRD. Paste the relevant BRD quote or close
paraphrase here so the developer never needs to re-read the BRD for this story.]

## Acceptance criteria

- [ ] AC1: [Specific, testable, binary — pass or fail. No vague language.]
- [ ] AC2:
- [ ] AC3:

## Governance and business rules

[Any immutability rules, MUST NOT conditions, or hard constraints from the BRD that apply.
If none, write "None."]

## Out of scope for this story

[What an eager developer might add that must NOT be in this story.]

## Test notes

[What a unit test or functional API test for this story must verify. Reference the
security boundary, state transition, or business rule being tested.]
```

Output all story cards grouped by feature and epic. Then wait for confirmation:

```
All stories written. Total: [N] stories across [N] epics.
Please review. Confirm to proceed to file creation, or tell me what to change.
```

**Do not create any files until this confirmation is received.**

---

## Step 5 — Create the planning folder structure

Only after Step 4 is confirmed, create the following folder and file structure in the repository:

```
planning/
├── README.md
├── workflow-status.md
├── PHASE-NN-name/
│   ├── README.md
│   └── EPIC-NN-name/
│       ├── README.md
│       └── FEAT-NN-name/
│           ├── README.md
│           └── STORY-NNN.md
```

**File content rules:**

### planning/README.md — master overview table

```markdown
# [Project Name] — Planning Overview

| Phase | Epics | Features | Stories | Status |
|---|---|---|---|---|
| [PHASE-01](./PHASE-01-name/) | N | N | N | draft |
```

### planning/workflow-status.md — flat living tracker

```markdown
# Workflow Status

| Story ID | Title | Epic | Feature | Phase | Priority | Status | Assignee |
|---|---|---|---|---|---|---|---|
| STORY-001 | ... | EPIC-01 | FEAT-01 | PHASE-01 | must-have | draft | — |
```

### planning/PHASE-NN-name/README.md — phase overview

```markdown
# PHASE-NN: [Name]

[Purpose of this phase — one paragraph]

| Epic | Features | Stories | Status |
|---|---|---|---|
| [EPIC-01](./EPIC-01-name/) | N | N | draft |
```

### planning/PHASE-NN/EPIC-NN-name/README.md — epic overview

```markdown
# EPIC-NN: [Name]

[Purpose and goal of this epic — one paragraph]

| Feature | Stories | Status |
|---|---|---|
| [FEAT-01](./FEAT-01-name/) | N | draft |
```

### planning/PHASE-NN/EPIC-NN/FEAT-NN-name/README.md — feature overview

```markdown
# FEAT-NN: [Name]

[Purpose of this feature — one paragraph]

| Story ID | Title | Priority | Status |
|---|---|---|---|
| [STORY-001](./STORY-001.md) | ... | must-have | draft |
```

### planning/PHASE-NN/EPIC-NN/FEAT-NN/STORY-NNN.md

Full story card using the exact template from Step 4.

After all files are created, output:

```
Planning structure created.

Summary:
  Phases:  [N]
  Epics:   [N]
  Features:[N]
  Stories: [N]
  Files written: [N]

Next step: Begin implementation. Pick the first must-have story
from planning/workflow-status.md and start development.
```

---

## Step 6 — Maintain workflow-status.md going forward

As stories move through implementation, `planning/workflow-status.md` must be kept current.

| Status | Meaning |
|---|---|
| `draft` | Story written, not yet started |
| `ready-for-dev` | Story reviewed and approved for development |
| `in-progress` | Developer is actively working on it |
| `review` | Code complete, awaiting human review |
| `done` | All acceptance criteria ticked, merged |

**Rules:**
- Only one story per epic should be `in-progress` at a time unless the human explicitly approves parallel work
- A story can only move to `done` when every acceptance criteria checkbox in its STORY file is ticked
- Status never moves backward except from `review` to `in-progress` if changes are requested
- The agent updates `workflow-status.md` at the start and end of every development session

---

## Step 7 — BRD updates and backlog maintenance

The BRD is a living document. When it changes — whether a full revised document is provided or a single requirement is mentioned in chat — the agent must follow this update protocol without exception. **No update, however small, bypasses this protocol.**

### How updates can arrive

**Option A — Revised BRD document**
The human provides an updated or annotated BRD file. The agent must compare it against the current planning structure, identify everything that changed, and surface the full impact list before touching any file.

**Option B — Adhoc chat update**
The human mentions a change conversationally — "we need to add X", "requirement Y has changed", "remove Z from scope". The agent must treat this with the same rigour as a document update. No immediate edits.

---

### Update protocol — follow this exactly regardless of how the update arrives

#### Step 7.1 — Classify the change

When an update arrives, first classify it and confirm understanding with the human before doing anything:

| Change type | Example |
|---|---|
| New requirement | "We need two-factor authentication" |
| Modified requirement | "Magic links now expire in 7 days not 30" |
| Removed requirement | "Drop the learning loop, it is Phase 3" |
| Scope change | "GM dashboard is now Phase 1 not Phase 2" |
| Clarification | "By locked we mean immutable at DB level, not just UI" |

Output exactly this and wait:

```
I have identified this as a [change type].

Affected area: [epic name / feature name / story ID — or "unknown, need to analyse"]
My understanding of the change: [one sentence plain English summary]

Is this correct? Confirm and I will show you exactly what will change before editing anything.
```

Do not proceed until confirmed.

#### Step 7.2 — Show the impact list

After the change type is confirmed, analyse the full planning structure and show every file that would be affected:

```
IMPACT ANALYSIS

Change: [summary]

Epics affected:              [list or "none"]
Features affected:           [list or "none"]
Stories affected:            [list — each with current status]

Stories to be ADDED:         [list or "none"]
Stories to be MODIFIED:      [list or "none"]
Stories to be REMOVED:       [list or "none"]
Stories to be REPRIORITISED: [list or "none"]

⚠ WARNING — the following stories are already in-progress or done.
  Changing them requires your explicit sign-off:
  [list or "none"]

Do you want to proceed with all of these changes?
Confirm, or tell me which ones to skip or adjust.
```

Do not touch any file until this is confirmed.

#### Step 7.3 — Execute changes one by one

After confirmation, make changes one file at a time and show exactly what will change before writing:

```
Updating STORY-012.md

  Field: acceptance criteria — AC2
  Before: "Magic link expires after 30 days"
  After:  "Magic link expires after 7 days"

  Field: status
  Before: ready-for-dev
  After:  draft  ← reset because the requirement changed

Write this change? Confirm to apply, or skip to leave unchanged.
```

Never batch-write changes silently. Every file touched must be shown before it is written.

#### Step 7.4 — Update workflow-status.md and README tables

After all story files are updated, refresh:
- `planning/workflow-status.md` — update rows for every changed story
- The affected `FEAT-NN/README.md` — update the story status table
- The affected `EPIC-NN/README.md` — update feature and story counts if stories were added or removed
- The affected `PHASE-NN/README.md` — update epic and story counts
- `planning/README.md` — update top-level counts if totals changed

Then output a summary:

```
UPDATE COMPLETE

Stories added:          [N]
Stories modified:       [N]
Stories removed:        [N]
Stories reset to draft: [N]
README tables updated:  [list of files touched]

planning/workflow-status.md is current.
```

---

### Rules specific to updates

- **Never edit a story that is `done`** without explicit human confirmation. Done means merged code exists — a story change may require a new story rather than an edit to the existing one.
- **Never silently remove a story.** Removed stories are marked `deprecated` in `workflow-status.md` with a reason recorded. The story file is kept on disk — status changes to `deprecated`, the file is never deleted.
- **Never add a story to an existing feature without checking** whether the addition changes the feature's scope enough to warrant a new feature grouping.
- **If the update affects a story that other stories depend on**, flag the full dependency chain in the impact list before proceeding. Do not leave dangling `depends_on` references.
- **A clarification that does not change any acceptance criteria is not a story edit.** Add a note to the Context section of the story only, leave all other fields untouched, and note the clarification in `workflow-status.md` as an annotation.
- **If multiple updates arrive together in a grouped document**, process them one change at a time through Steps 7.1–7.3. Do not batch all changes and write them in one pass — each change gets its own confirmation gate.

---

## Dashboard — planning/tools/

The planning folder ships with a local dashboard server that renders all planning files as a live web UI. It requires Node.js and must be running for the dashboard to work.

### Files

| File | Purpose |
|---|---|
| `planning/tools/package.json` | Dependencies: express, gray-matter, chokidar |
| `planning/tools/server.js` | Express API server with in-memory cache and file watcher |
| `planning/tools/parser.js` | Markdown and frontmatter parsing logic |
| `planning/tools/dashboard.html` | Frontend shell served at http://localhost:3001 |

### First-time setup

Run this once after cloning or when `node_modules` is missing:

```bash
cd planning/tools && npm install
```

### AGENT INSTRUCTION — MANDATORY

**After completing Step 5 (file creation) or Step 7 (any update), output exactly this message and do not continue until the human acknowledges:**

```
Planning files written. To view the dashboard:

  1. Open a NEW terminal tab  ← do not use this session's terminal
  2. Run:  cd planning/tools && node server.js
  3. Open: http://localhost:3001

The server watches planning/ for changes automatically.
You do not need to restart it when files are updated.
Leave it running in the background while you work.
```

**The agent must never run `node server.js` itself.** It runs in the background and blocks the terminal. Always instruct the human to open a new tab. Never use `&` to background it. Never pipe it. Never assume it is already running.

### Dashboard features

- **Backlog tab** — all stories from workflow-status.md with search, filters by phase, status, and priority, and inline story detail with acceptance criteria. Click any row to expand. Click Edit to update status, priority, estimate, and acceptance criteria — saves directly back to the markdown file.
- **Sprint tab** — kanban view of stories in ready-for-dev / in-progress / review, plus phase progress bars.
- **Live reload** — the server watches planning/ with chokidar. Any markdown file saved on disk is reflected on the next fetch with no server restart needed.
- **Offline fallback** — if the server is not running the dashboard shows a clear error with the command to start it.
