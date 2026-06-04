# VEP — Vendor Evaluation Governance Platform
## Claude Code Context File — read this first in every session

---

## What This System Is

A governance-first, evidence-driven vendor evaluation platform. It enforces a structured 4-layer evaluation workflow with strict role separation, immutable audit trails, and zero tolerance for score manipulation or workflow bypass.

**It is NOT** a procurement tool, contract negotiator, or automated decision-maker.

---

## Monorepo Layout

```
code/
├── vep-be/      Spring Boot 3.2.1 / Java 17 backend (REST API + H2 → PostgreSQL)
├── ves-fe/      Angular 21 frontend (standalone components)
└── CLAUDE.md    ← this file
```

Each sub-project has its own `CLAUDE.md` with implementation-level detail.

---

## NON-NEGOTIABLE Logging Rules — Backend

**Every service method MUST have structured entry, exit, and exception logging. No exceptions.**

### Log levels
- `INFO` — method entry/exit, important state transitions (default; always visible in prod)
- `DEBUG` — detailed payloads, intermediate values (only visible when debug enabled)
- `ERROR` — every caught exception that represents a failure; must include full stack trace

### What to log
- **Entry**: method name + key input identifiers (IDs, not full objects) — `log.info("→ getFramework called projectId={}", projectId)`
- **Exit**: method name + outcome summary — `log.info("← getFramework completed frameworkId={}", fv.getId())`
- **Exception**: `log.error("✗ getFramework failed projectId={} error={}", projectId, e.getMessage(), e)`
- **Detailed data**: use `log.debug(...)` for full objects, payloads, SQL results — never at INFO

### Correlation IDs (MDC)
Every inbound request must populate MDC before reaching any service:
- `requestId` — UUID per HTTP request (set in a servlet filter)
- `sessionId` — vendor session token hash or internal user email (set after auth)
- Future microservice calls: propagate `X-Request-Id` header and read `traceId`/`spanId` from Micrometer Tracing

### Implementation
- Use `@Slf4j` (Lombok) on every service and controller class — never create `Logger` manually
- MDC populated via `RequestLoggingFilter` (to be implemented — see Pending work below)
- Log format must include `%X{requestId}` and `%X{sessionId}` in logback pattern

---

## NON-NEGOTIABLE API Documentation — Backend

**All controllers MUST have complete SpringDoc/OpenAPI annotations. No unannotated endpoints.**

- Dependency `springdoc-openapi-starter-webmvc-ui` is already in `pom.xml` — Swagger UI at `/swagger-ui.html`
- Every controller class: `@Tag(name = "...", description = "...")`
- Every endpoint method: `@Operation(summary = "...", description = "...")`
- Every response shape: `@ApiResponse(responseCode = "200", ...)` + error codes
- New endpoints added without annotations = non-negotiable violation

**Current status**: `ProjectController`, `VendorController`, `FrameworkVersionController` annotated. `AuthController` and `VendorPortalController` are missing — see Pending work below.

---

## NON-NEGOTIABLE Testing Rules — Backend

**Every service method MUST have unit tests. No exceptions. Never skip this.**

- Framework: JUnit 5 + Mockito
- Every service method needs: happy path + at least one failure/exception path
- All governance rules must be covered: state transition guards, ownership checks, locked-layer enforcement, permission enforcement
- Controller tests use MockMvc — no full server spin-up required
- Mock repositories with Mockito in unit tests — do not spin up a real DB for every test
- No `@Disabled` tests in committed code — if a test is broken, fix it, don't disable it
- When adding a new endpoint or service method, write the test in the same session — do not defer

---

## NON-NEGOTIABLE Testing Rules — Frontend

**Every service and component MUST have unit tests. No exceptions. Never skip this.**

- Framework: Jasmine + Karma (Angular default)
- Every service method tested with `HttpClientTestingModule` — verify correct URL, HTTP method, and request payload
- Components tested with `TestBed` — verify signals update correctly, loading/error/success states all render
- All guards tested: auth, no-auth, and permission guard with both allowed and denied cases
- Permission checks must be tested — restricted UI must not render without the correct permission
- No `fdescribe` / `fit` / `xdescribe` / `xit` in committed code — no focused or skipped tests
- When adding a new component or service method, write the test in the same session — do not defer

---

## NON-NEGOTIABLE UI Rule

**Every screen must be fully responsive. No exceptions.**
All pages must work correctly on mobile, tablet, and desktop. Use CSS media queries, flex/grid, and fluid widths. Never use fixed pixel widths that break on smaller screens. This applies to every component — new and existing.

---

## NON-NEGOTIABLE Governance Rules

These rules must be enforced in all code. Violations = system failure.

1. **Immutability after lock** — Locked layers, scores, and evidence cannot be edited, deleted, or overwritten. No exceptions.
2. **Workflow-driven transitions** — State changes via service/system only. No manual status updates.
3. **Evidence-gated** — No evaluation submission without at least one evidence artifact linked.
4. **RBAC everywhere** — Spring `@PreAuthorize` on all backend endpoints. Frontend checks are UX-only.
5. **Complete audit trail** — Every state transition logged (who, what, when, evidence).
6. **AI is read-only** — AI companion never writes to evaluation records, never scores, never decides.
7. **Vendor isolation** — Zero cross-vendor data exposure. One vendor never sees another's data.
8. **No manual overrides** — No admin endpoints for score changes. No backdoors.

---

## Core Domain Model (Key Entities)

```
Project (DRAFT → ACTIVE, one-way)
  └── bound to one FrameworkVersion (frozen after activation)
  └── ProjectVendor (per vendor in project)
        └── status: NOT_INVITED → INVITED → SUBMITTED
                  → L1_IN_PROGRESS → L1_LOCKED
                  → L2_IN_PROGRESS → L2_LOCKED
                  → L3_IN_PROGRESS → L3_LOCKED
                  → L4_IN_PROGRESS → L4_LOCKED
                  → EVALUATION_CONSOLIDATED → AWARDED / REJECTED / DISQUALIFIED

FrameworkVersion
  └── EvaluationLayer (L1–L4, ordered, weighted, sum=100%)
        └── EvaluationAction (ordered, weighted per layer, sum=100%)
              └── EvaluationQuestion (TEXT/SINGLE_SELECT/MULTI_SELECT/YES_NO/NUMERIC/FILE_UPLOAD)
                    └── QuestionOption (for select types)

EvaluationRecord (per vendor, per action)
  status: DRAFT → SUBMITTED_FOR_REVIEW → APPROVED → LOCKED
                         ↓
                  REVIEW_RETURNED (loops back to DRAFT)
  Immutable after LOCKED.

EvidenceArtifact — versioned, cannot be deleted once referenced by locked eval
ClarificationThread — vendor Q&A; public items feed FAQ
CommitteeComment — must be addressed/closed before consolidation
```

---

## Evaluation Layers

| Layer | Primary Owner | Purpose | Kill-Switch |
|---|---|---|---|
| L1: Engineering Techno-Commercial Gate | Engineering Evaluator | Technical feasibility | Yes — immediate disqualification |
| L2: Commercial & Delivery Risk | Finance + Development Evaluator | Commercial practicality + delivery capability | No |
| L3: Handover & Close-Out Readiness | Property Evaluator | Lifecycle/FM risk | No |
| L4: Future & Operational Assurance | Property + Development Evaluator | Future-readiness | No |

Layer N+1 cannot open until Layer N is LOCKED.

---

## Roles & Key Permissions

| Role | Key Access |
|---|---|
| SYSTEM_ADMIN | Full admin, bypasses ownership checks, no scoring |
| ADMIN | Full CRUD on projects/vendors, subject to ownership |
| Engineering Evaluator | L1 primary owner, comment-only L2/L3 |
| Finance Evaluator | L2 Commercial primary owner |
| Development Evaluator | L2 Delivery + L4 Scalability primary owner |
| Property Evaluator | L3 + L4 FM primary owner |
| Project Committee | Read-only all layers, comment access |
| GM / Senior Management | Read-only, final award decision |
| Vendor Rep | Magic-link access only — submissions + clarifications, no scores |

**Permission model:** JWT contains a `permissions` claim (array of strings). Frontend reads permissions from JWT — never hardcodes role→permission mapping. Backend is source of truth.

Known permissions: `PROJECT_CREATE`, `PROJECT_VIEW`, `PROJECT_UPDATE`, `PROJECT_ACTIVATE`, `PROJECT_BIND_FRAMEWORK`, `VENDOR_VIEW`, `VENDOR_CREATE`, `VENDOR_UPDATE`, `USER_MANAGE`, `FRAMEWORK_MANAGE`

---

## Phase-1 MVP Scope (Current Focus)

In scope: Project CRUD, framework version management, vendor invitation/submission, L1–L4 evaluation workflows, primary/secondary evaluator model, evidence upload, committee comments, manual consolidation, GM decision, magic link vendor access, basic AI companion (read-only), audit logging, Template Control Center.

Out of scope (Phase 2+): Automated vendor comms, advanced FAQ intelligence, pattern detection, predictive analytics, BOQ assistance, ERP integrations.

---

## ⚠️ IMPORTANT — DO NOT HALLUCINATE

Claude hallucinated during the 2026-04-07 session — repeatedly removed surrounding lines when making targeted edits, even after being corrected. Next session: always read the exact target block before editing, make only the change asked, and do not remove any surrounding content under any circumstances.

---

## ⚡ NEXT SESSION — START HERE

**Next task: Vendor Submission Panel — show framework questions to the vendor**

### Layout
Mirror the framework builder's three-pane vertical layout exactly:
- **Left pane** — Layers list (L1, L2, L3, L4); click to select active layer
- **Middle pane** — Actions list for the selected layer; click to select active action
- **Right pane** — Questions for the selected action; vendor fills answers here

### Plan

**Step 0 — Verify backend before writing any frontend:**
Check whether the vendor portal already has an endpoint to fetch the full framework structure (layers → actions → questions) scoped to the vendor's projectVendorId. Look in `VendorPortalController` and `VendorPortalService`. If it does not exist, build it first.

**Step 1 — Backend (if missing):**
- Add `GET /api/vendor-portal/framework` — returns the full FrameworkVersion tree (layers → actions → questions → options) bound to the vendor's project
- Scoped entirely via `VendorPrincipal` (projectId from JWT, no request params)
- Reuse existing FrameworkVersion/Layer/Action/Question entities — read-only, no new tables
- Return a flat-friendly DTO tree: `VendorFrameworkResponse` → layers → actions → questions → options

**Step 2 — Frontend models + service:**
- Add `VendorFrameworkLayer`, `VendorFrameworkAction`, `VendorFrameworkQuestion`, `VendorFrameworkOption` interfaces to `vendor-portal.model.ts`
- Add `getFramework()` method to `vendor-portal.service.ts`

**Step 3 — Submission panel component:**
- Three vertical panes inside `.submission-panel` matching framework builder layout
- Left: layer list — highlight selected, show layer name + weight
- Middle: action list for selected layer — highlight selected, show action name + weight
- Right: questions for selected action — render each question by type (TEXT → textarea, YES_NO → toggle, SINGLE_SELECT → radio, MULTI_SELECT → checkboxes, NUMERIC → number input, FILE_UPLOAD → placeholder for now)
- All panes scroll independently
- Read the framework builder CSS/HTML for exact pane structure to replicate it

**Step 4 — Write unit tests (non-negotiable)**

---

## Current Implementation Status

### Backend (`vep-be`)
| Area | Status |
|---|---|
| Auth (JWT login) | Done |
| Organizations | Done |
| Users + RBAC permission matrix | Done |
| Projects (CRUD, activate, bind framework) | Done |
| Vendors (list + create) | Done |
| Ownership checks (strategy pattern) | Done |
| Full framework API — versions, layers, actions, questions, publish | Done |
| Vendor invitation (ProjectVendor, invite/remove endpoints) | Done |
| Vendor portal + magic link email (token, dual auth chain, outbox) | Done |
| Vendor portal CORS fix (`VendorSecurityConfig` — injected `CorsConfigurationSource`) | Done |
| Vendor portal framework endpoint (`GET /vendor-portal/framework`) | Done |
| OpenAPI annotations — all controllers fully annotated | Done |
| Unit tests — `VendorPortalServiceTest` (9 tests) | Done |
| Structured logging — `RequestLoggingFilter`, logback with file rotation, batch to separate file, `@Slf4j` all services | Done |
| Evaluation engine (records, layer locking) | **Next after vendor submission** |
| Evidence management | **Pending** |
| Audit log | **Pending** |

### Frontend (`ves-fe`)
| Feature | Status |
|---|---|
| Login | Done |
| Layout + nav | Done |
| Permission service + `*hasPermission` directive | Done |
| Auth/error interceptors | Done |
| Projects list + detail + create | Done |
| Vendors list + create (side drawer) | Done |
| Framework upload + YAML parser + viewer | Done |
| Template Control Center | Done |
| Framework builder — models + service (all 19 API methods) | Done |
| Framework builder — full builder UI (layers, actions, questions, publish dialog) | Done |
| Assign framework — picker in project detail | Done |
| Activate project — button in project detail | Done |
| Vendor invitation — vendors tab in project detail | Done |
| Vendor portal UI — full layout, topbar, invite expiry counter, three-pane submission panel | Done |
| Vendor portal unit tests — service (9) + component (14) | Done |
| Evaluation workflow UI | **Next** |
| Evidence upload UI | **Pending** |
| Dashboards (evaluator, committee, GM) | **Pending** |

---

## Framework Builder — Complete

All steps done. Key file: `ves-fe/src/app/features/framework-builder/framework-builder/framework-builder.component.ts`

1. ✅ Create framework version metadata → navigate to `/frameworks/:versionId`
2. ✅ Models + service wired to all backend endpoints (19 API methods)
3. ✅ `FrameworkBuilderComponent` — loads version, header, back button
4. ✅ Layers screen — add/edit/delete, inline forms, weight bar
5. ⏭ CDK drag-reorder — **deferred to future (nice-to-have, not MVP)**
6. ✅ Actions screen per layer — add/edit/delete, inline forms, weight bar
7. ✅ Questions screen per action — table view, inline forms, options sub-panel for select types
8. ~~Hierarchy tree panel~~ — **removed as redundant** (three-pane layout makes it unnecessary)
9. ✅ Persistent validation bar — real-time weight errors, publish button gated
10. ✅ Publish dialog — summary (layers/actions/questions), confirm & publish, auto-navigate on success

Key rules: layer weights sum to 100%, action weights per layer sum to 100%, version immutable once published, requires `FRAMEWORK_MANAGE` permission.

---

## API Patterns

- **Base URL**: `http://localhost:8080/api`
- **Auth**: Bearer JWT in `Authorization` header
- **Standard response**: `{ success, data, timestamp, message }`
- **Error response**: `{ success: false, error: { code, message, details } }`
- **Framework endpoint**: `POST /api/frameworks` (full structure — see `vep-be/documentation/prompt-backend-framework-api.md`)
- **Framework versions list**: `GET /api/framework-versions` (for project binding)
- **Projects**: `GET/POST /api/projects`, `PATCH /api/projects/{id}/activate`, `PATCH /api/projects/{id}/framework`

---

## Key Files to Reference

### Backend
- `vep-be/.clinerules-context.md` — Full backend architecture, patterns, code templates
- `vep-be/documentation/prompt-backend-framework-api.md` — Framework API contract + DB schema + Spring implementation guide
- `vep-be/src/main/resources/db/migration/` — Flyway migrations
- `vep-be/src/main/java/com/vez360/ves/` — All source (controllers, services, models, security)

### Frontend
- `ves-fe/.clinerules-frontend-angular.md` — Angular 21 patterns, project structure, component conventions
- `ves-fe/documentation/tmp/framework-builder.md` — Active feature spec (Steps 2–10)
- `ves-fe/documentation/permission-model.md` — JWT permission model + frontend integration guide
- `ves-fe/documentation/assigning_framework_version.md` — Framework binding flow
- `ves-fe/documentation/brd.md` — Full BRD (read if deep domain context needed)
- `ves-fe/src/app/features/framework-builder/` — Current framework builder implementation

---

## Tech Stack Summary

| | Frontend | Backend |
|---|---|---|
| Framework | Angular 21 (standalone) | Spring Boot 3.2.1 |
| Language | TypeScript | Java 17 |
| State | RxJS BehaviorSubjects (services) | — |
| UI Library | Angular Material + CDK | — |
| HTTP | Angular HttpClient | Spring MVC REST |
| Auth | JWT (decode on FE, verify on BE) | Spring Security + JWT |
| DB | — | H2 (dev) → PostgreSQL (prod) |
| Migrations | — | Flyway |
| Build | Angular CLI / esbuild | Maven |
| Dev port | 4200 | 8080 |

---

## Ownership Rules (Backend)

Mutation endpoints enforce both permission AND ownership:
- `PUT /projects/{id}` — only project creator can update (unless SYSTEM_ADMIN)
- `PATCH /projects/{id}/framework` — only project creator can bind
- `PATCH /projects/{id}/activate` — only project creator can activate
- SYSTEM_ADMIN bypasses all ownership checks globally
- Pattern: `OwnershipChecker` interface + `@CheckOwnership` annotation via AOP

---

## Database (Development)

H2 file-based at `./data/vesdb`. Access: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:file:./data/vesdb` | Username: `sa` | Password: (empty)
- Default admin: `rahmathullah@vez360.com` / `admin123`
