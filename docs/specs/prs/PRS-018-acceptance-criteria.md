| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-018 | Acceptance Criteria | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Define how requirements in this library are verified as met — the framework that turns "shall" statements into pass/fail checks, tied to the project's existing Definition of Done and Testing Philosophy rather than inventing a parallel process.

**Related docs:** PN-GOV-011 (Definition of Done), PN-GOV-017 (Testing Philosophy), PRS-004..017 (the requirements verified), PRS-020 (traceability).

---

## 1. Verification Methods

Each requirement is verified by at least one method. The method is recorded in the traceability matrix (PRS-020) as requirements move toward implementation.

| Method | Code | Applies to |
|---|---|---|
| Automated test | **T** | Pure logic (reducers, deck builders, scoring), safety-gating no-bypass checks, server-authority checks |
| Manual/device verification | **M** | Sensor/motion behavior, PWA install, real-device accessibility, dim-room/one-hand usability |
| Inspection/review | **I** | Structural requirements (single registry, module boundaries, no-hardcoded-token) — verified in code review, later by lint rules |
| Measurement | **Me** | Performance budgets, Lighthouse scores, payload sizes, response-time targets |
| Demonstration | **D** | End-to-end journeys (PRS-007) demonstrated working |

## 2. Stage Acceptance Gates

A stage (PRS-003 §1) is accepted only when every requirement tagged for that stage at priority **C** (critical) passes verification, and no requirement at any priority is in a known-failing state without a logged, owner-accepted exception (PN-GOV-016 debt process).

| Stage | Representative critical gates (non-exhaustive — full list via PRS-020 filtered by stage + priority C) |
|---|---|
| 0 (corrected offline foundation) | FR-SAF-001 (no consent bypass — **T**), FR-SET-001/002/003/005 (settings honored — **T/M**), FR-GST-001 + NFR-OFF-001 (full offline play — **T/M**), NFR-PERF-001 (Lighthouse ≥90 — **Me**), NFR-A11Y-001 (WCAG AA — **M/I**) |
| 1 (structural consolidation) | FR-PLT-001/002/003 (single registry, wired routes, module isolation — **I/T**), NFR-MAINT-004 (lint/typecheck in CI — **T**), NFR-PERF-002 (≤250KB/route — **Me**), FR-SAF-007 (safety tests in CI — **T**) |
| 2 (online multiplayer) | FR-ONL-001 (additive-only — **I/D**), FR-ROM-003 + NFR-SEC-005 (room-scoped state — **T**), FR-ACC-002 (no free feature moved behind auth — **I**) |
| 3 (competitive) | FR-PP-001 + NFR-SEC-003 (server-authoritative points — **T**), FR-TRN-003 (server-authoritative results — **T**), FR-TRN-001 (casual always available — **D**) |
| 4 (community/live-ops) | FR-COM-001 (no community gating — **I/D**), FR-CNT-007 + NFR-OFF-002 (offline content persists post-event — **T/M**), FR-ADM-005 (safety non-configurable — **I/T**) |

## 3. Safety-Critical Acceptance (Non-Negotiable)

Requirements in PRS-004 §9 (SAF) and the server-authority requirements (FR-PP-001, FR-TRN-003, FR-MM-003) have a hard acceptance rule: they are verified by **automated test (T)** that runs in CI before every production deployment (PN-GOV-017 §1, PN-GOV-018 §2). A release in which any SAF automated test is failing or absent shall not be deployed. This is the concrete, permanent guard against RISK-001 recurring.

## 4. Definition of Done Linkage

No requirement is "done" merely because it is implemented — it is done when it meets the applicable checklist in PN-GOV-011, including its own PRS acceptance method here. This document does not replace the Definition of Done; it supplies the requirement-specific verification that PN-GOV-011's "testing" and "acceptance" items point to.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial acceptance framework under Directive 005. |
