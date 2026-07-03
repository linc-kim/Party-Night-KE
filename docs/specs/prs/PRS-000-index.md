| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-000 | Product Requirements Specification — Index & Final Review | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Entry point to the Product Requirements Specification library — its conventions, document map, and the Directive 005 Final Review (consistency check, duplicate/gap analysis, recommended future specs).

**Related docs:** PN-BP-001 (Platform Blueprint — the tier above), the future Technical Architecture Spec and siblings (the tier below), PN-GOV-002 §2c (registration).

**Status note:** Every document in this library is at status **Review**, not **Active**. Per PN-GOV-006 §2, a specification requires explicit Project Owner approval before it becomes `Active` and binding. This library is complete and internally consistent, awaiting that sign-off.

---

## 1. Library Conventions

- **Requirement ID:** `FR-<CODE>-NNN` (functional) / `NFR-<AREA>-NNN` (non-functional). Codes are allocated one-home-per-family in PRS-004 §1.
- **Normative language:** shall / shall not / must only. No "should / preferably / ideally / maybe."
- **Every requirement is:** uniquely identified, atomic, testable (method in PRS-018), stage-tagged (PRS-003 §1), prioritized (C/H/M), and traced (per-row `Trace` + roll-up in PRS-020).
- **One home per requirement** — no requirement is defined in two documents (PN-GOV-004 §1.2). Cross-references point to the home, never restate.

## 2. Document Map

| Doc | Title | Role |
|---|---|---|
| PRS-000 | Index & Final Review | This document |
| PRS-001 | Executive Summary | Orientation |
| PRS-002 | Product Vision | Vision → measurable outcomes (VO-01..08) |
| PRS-003 | Scope | Staged scope, conditioned scope, out-of-scope (OOS-01..10) |
| PRS-004 | Functional Requirements — Platform Core | ONB, GST, ACC, PRF, SET, PWA, NTF, SAF, SYN, ADM (46) |
| PRS-005 | Non-Functional Requirements | 11 quality attributes (40) |
| PRS-006 | User Personas | Persona/role ID registry |
| PRS-007 | User Journeys | End-to-end flows → requirements |
| PRS-008 | User Stories | 24 structured stories |
| PRS-009 | Platform Requirements | PLT — structural (8) |
| PRS-010 | Offline Requirements | OFF (7) |
| PRS-011 | Online Requirements | ONL (6) |
| PRS-012 | Multiplayer Requirements | ROM/INV/MM/MPS/TRN (21) |
| PRS-013 | Community Requirements | COM/DSC/MODC (10) |
| PRS-014 | Progression & Rewards | PP/ACH (8) |
| PRS-015 | Content Management | CNT (8) |
| PRS-016 | Accessibility | A11Y (8) |
| PRS-017 | Analytics & Observability | ANL (7) |
| PRS-018 | Acceptance Criteria | Verification framework + stage gates |
| PRS-019 | Risks, Assumptions & Constraints | PRSR/PRSA registers, open decisions OD-1..7 |
| PRS-020 | Requirements Traceability Matrix | Upstream + forward traceability |

## 3. Final Review (Directive 005 Mandate)

### 3.1 Contradiction check against existing documentation

A full pass was made against the Constitution, governance suite, Knowledge Base, and Blueprint. **One genuine governance conflict was found and is documented rather than silently resolved** (see §3.2). No contradictions were found with the Knowledge Base or Blueprint — every requirement family cross-references its governing source rather than reinterpreting it (PRS-020 §1). Where this library adds specificity (e.g., concrete performance numbers flagged **[PRS-set]** in PRS-005), it does so only where no governing figure existed, and flags it for challenge.

### 3.2 Documented conflict — spec file-naming vs. PN-GOV-003 §2

**Conflict:** PN-GOV-003 §2 (Documentation Standards) states specs use *"no numeric prefix (specs are referenced by name, not sequence)."* Directive 005 mandates a numbered library, `PRS-000` through `PRS-020`. These are in direct tension.

**Not silently resolved.** Per PN-GOV-006 §3 and the Directive's own instruction, this is surfaced here and resolved via an explicit governance amendment (ADR-0004, DEC-0006) that adds a "numbered modular spec library" exception to PN-GOV-003 §2 — the numbering demonstrably serves cross-reference precision across 21 interdependent documents, which is exactly the "if a convention matters, write it down" spirit of the governance suite. The amendment is recorded in the same session this library is created; if the Project Owner prefers the original name-only convention, the library can be renamed with no content change, and the amendment reverted.

### 3.3 Duplicate-requirement analysis

The one-home-per-requirement rule (PRS-004 §1, §1 above) was applied throughout. Deliberate cross-references (e.g., PRS-016 A11Y pointing to PRS-005 NFR-A11Y for measurable bars; PRS-010 OFF pointing to PRS-005 NFR-OFF for the resilience envelope) are **references, not duplicates** — the requirement is defined once and cited elsewhere. No requirement is normatively stated in two places. Two areas were specifically checked because they naturally tempt duplication: (a) offline behavior (split cleanly — behavioral in PRS-010, measurable in PRS-005 §10), and (b) accessibility (split cleanly — behavioral in PRS-016, conformance bar in PRS-005 §5).

### 3.4 Gap analysis — missing requirements

Areas checked for coverage against the Blueprint capability map (PN-BP-001 §4) and the Directive's functional/NFR checklists. All are covered. Three areas are **intentionally thin** and flagged as such rather than left as silent gaps:
- **Support** (ROLE-SUP) — covered only at FR-ADM-006 behaviorally; full support workflows belong to the Operations Spec, appropriately deferred.
- **Payments** — deliberately not specified beyond the boundary constraint (FR-ONL / PN-BP-001 §9), because it is blocked on OD-1 (business model). Specifying it now would invent a decision the Knowledge Base reserved.
- **Discord integration depth** — behavioral only (FR-DSC), blocked on OD-7. Full depth belongs to the Community Spec.

These are correct deferrals, not omissions — each is traceable to an open decision (PRS-019 §3) or a downstream spec.

### 3.5 Recommended specifications to author before implementation

Beyond the three already named in the Blueprint (Game Design Spec, Technical Architecture Spec, and the anticipated Game Economy Spec), this review recommends, in priority order for the immediate roadmap:

1. **Technical Architecture Specification** — required before any Stage 1 structural work (single registry, module boundaries) begins in earnest; it turns PRS-009 (PLT) and the offline/online contract (PRS-010/011, canonical in PN-BP-001 §9) into concrete architecture.
2. **Game Design Specification** — required before the Stage 0 repairs to consent/settings are considered fully specified at game level (PRS-004 §9 leaves the exact consent re-confirmation window to the GDS).
3. **Testing Specification** — recommended early, because the safety-critical automated-test acceptance gate (PRS-018 §3) needs a concrete test strategy to be enforceable; PN-GOV-017 is the philosophy, a Testing Spec would be the concrete plan.
4. **Security Specification, Design System Specification, Admin Platform Specification, Community Specification, Operations Specification, Deployment Specification** — authored as their corresponding stages approach (mapped in PRS-020 §3), not all upfront.

### 3.6 Consistency statement

With the single, explicitly-documented and amendment-resolved naming conflict (§3.2) as the sole exception, this PRS library is internally consistent and consistent with the project's constitutional, philosophical, and architectural foundation. Every requirement traces upward to at least one governing source; no requirement contradicts a Constitutional tenet, a Knowledge Base commitment, or a Blueprint boundary; and every deferral is tied to a logged open decision or a named downstream specification.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial index and Final Review under Directive 005. |
