# ADR-0007: Establish the AI Session Continuity System as the Project's Onboarding & State Layer

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 2026-07-03 |
| Deciders | Project Owner (Directive 008), AI Engineering Session (drafted) |
| Tier | 2 |
| Related | DEC-0009, PN-GOV-006 (AI Collaboration Guide), PN-GOV-020 (Knowledge Management), PN-GOV-003 §11, AI-000 |

## Context

After Directives 001–007, the repository holds ~120 documents and the working context needed to continue the project has grown far beyond what a new Claude session can reconstruct from conversation history. Directive 008 required a curated system that lets a fresh session onboard from the repository in minutes — replacing dependence on chat history and scaling to years of development.

Two existing governance documents already touch this space: `PN-GOV-006` (AI Collaboration Guide — enforceable AI behavior rules) and `PN-GOV-020` (Project Memory & Knowledge Management — the knowledge taxonomy). A naive continuity system would duplicate them, creating the second-source-of-truth defect the governance itself forbids (`PN-GOV-004 §1.2`).

## Decision

Establish a new documentation class `AI-` in `docs/ai/` (`AI-000`–`AI-009`) as the project's **onboarding, navigation, and living-state layer**. It is deliberately *content-free about the product and rules* — it points to authoritative homes rather than restating them. `PN-GOV-006` remains authoritative for enforceable AI rules; `PN-GOV-020` for the knowledge taxonomy; `AI-008` is an explicitly non-authoritative digest of `PN-GOV-006`. The system's genuinely new content, with no governance equivalent, is: `AI-002` (living Project State snapshot, updated every milestone), `AI-004` (session handoff template), `AI-009` (context-recovery procedure + pre-work checklist), and the task-segmented reading tables in `AI-003`. The onboarding critical path is three short docs (`AI-001` → `AI-002` → `AI-003`).

## Alternatives Considered

- **Extend `PN-GOV-006`/`PN-GOV-020` in place instead of a new category.** Rejected — the continuity system needs a *living* state doc (`AI-002`) and rapid-onboarding framing that don't fit governance docs (which are stable, rule-oriented, and amended formally). A distinct, clearly-subordinate category with an explicit "points-to-not-restates" contract keeps governance clean while adding the onboarding layer.
- **Restate the rules/reading-order directly in the AI docs for convenience.** Rejected — that is precisely the second-source-of-truth defect. Resolved by making `AI-008` a marked digest and `AI-003` an *extension* of `PN-GOV-006 §1`, with the governance doc winning on any difference.
- **A single large onboarding document.** Rejected — the directive required task-segmented reading to minimize context; one doc would force loading everything. The 10-doc set keeps the critical path to ~3 short docs and the rest on-demand.

## Consequences

- **Positive:** a new session onboards from ~3 curated docs instead of replaying ~8 directives of conversation — roughly 1–2 orders of magnitude less context, with better fidelity (AI-000 §3.4). The project no longer depends on conversation history existing. A standard handoff (`AI-004`) makes every session's end resumable.
- **Negative / tradeoffs:** `AI-002` must be kept current every milestone or it misleads (a stale state snapshot is worse than none) — an ongoing discipline. `AI-006`/`AI-007` lightly summarize governance and could drift; flagged in AI-000 §3.1 as the first merge candidates if trimming.
- **Follow-up required:** `PN-GOV-003` amended with the `AI-` doc class (§11); `PN-GOV-006` gains a pointer to the system; Master Index §2f; Decision Log DEC-0009; ADR README; a root `README.md` with the one-line startup protocol (recommended in AI-000 §3.5).

## Notes

Tier 2 (not Tier 3): this establishes a documentation/operational category and amends documentation standards, with no product, architecture, or safety impact — lighter than the spec-library ADRs, but warranting an ADR because it creates a category and touches governance docs, following the ADR-0004 precedent.
