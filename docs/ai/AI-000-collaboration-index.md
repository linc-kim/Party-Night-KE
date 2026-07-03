| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| AI-000 | AI Collaboration Index & Final Review | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Master index for the AI Session Continuity System (`docs/ai/`, `AI-000`–`AI-009`) — the layer that lets any future Claude session onboard from the repository instead of from conversation history. Also holds the Directive 008 Final Review.

**Related docs:** `PN-GOV-006` (AI Collaboration Guide — the *authoritative* rules this system points to), `PN-GOV-020` (Knowledge Management), `PN-GOV-002` §2f (registration).

---

## 1. The System at a Glance

| Doc | Purpose | Read when |
|---|---|---|
| **AI-001** Onboarding | Orient in minutes | **Every session, first** |
| **AI-002** Project State | Living snapshot: done / open / next | **Every session, second** |
| **AI-003** Reading Order | Exactly what to read per task | **Every session, third** |
| AI-004 Handoff Template | End-of-session format | Ending a session |
| AI-005 Repo Navigation | Folder/category map | Task not in AI-003 |
| AI-006 Dev Lifecycle | Idea→maintenance path | Placing your work in the flow |
| AI-007 Spec Lifecycle | How specs move Draft→Active | Writing/amending a spec |
| AI-008 Working Rules | 60-second rules digest | Anytime; verify vs. PN-GOV-006 |
| AI-009 Context Recovery | Minimal-context recovery + pre-work checklist | **Every session, before acting** |

**The critical path is three short documents: AI-001 → AI-002 → AI-003 (+ the AI-009 checklist).** Everything else is reference, read on demand.

## 2. Relationship to Existing Governance (no duplication)

This system does **not** restate product or rule content — it *points* to the authoritative homes. Specifically, to avoid the second-source-of-truth defect (`PN-GOV-004 §1.2`):

- **`PN-GOV-006` (AI Collaboration Guide) remains authoritative** for enforceable AI rules (reading order, approval tiers, prohibited behaviors, session protocol). **AI-008 is an explicitly non-authoritative digest** of it; **AI-003** extends its reading order with task-specific paths.
- **`PN-GOV-020` (Knowledge Management)** remains authoritative for the knowledge taxonomy; **AI-005** is the fast navigational view.
- **The genuinely new content** — with no governance equivalent — is: **AI-002** (living project-state snapshot), **AI-004** (handoff template), **AI-009** (context-recovery procedure), and the task-segmented reading tables in **AI-003**. These are the system's real value-add.

## 3. Final Review (Directive 008 Mandate)

### 3.1 Unnecessary documentation?

The 10-doc set is near the floor for what the directive required, but honestly: **AI-006 (Dev Lifecycle) and AI-007 (Spec Lifecycle) are the lightest-weight** — much of their content also lives in `PN-GOV-004 §2`, `PN-GOV-011`, `PN-GOV-003 §4`, `PN-GOV-015`. They are kept because they give a session a *single-glance* lifecycle map that's otherwise scattered across four governance docs — a real onboarding convenience — but they are the first candidates to merge if the system is ever trimmed. Recommendation: keep for now; revisit if they drift from the governance they summarize.

### 3.2 Duplicated information across AI docs?

Minimized by design. Each AI doc has one job (index / onboard / state / reading / handoff / nav / dev-lifecycle / spec-lifecycle / rules / recovery). The one intentional, controlled overlap: the "universal minimum reading" (AI-001 §10, AI-003 top, AI-009 §1) appears in three places — because each is a natural entry point and the pointer must be present at each. That repetition is a 1-line pointer, not duplicated content, and is worth the redundancy for reliability.

### 3.3 Further simplifications recommended

- If token budget ever tightens, **merge AI-006 + AI-007** into one "Lifecycles" doc.
- Keep **AI-002 ruthlessly current** — a stale Project State is worse than none (it misleads). Its accuracy matters more than any other doc in this set.
- Resist growing this category. New AI docs should be rare; prefer improving AI-002/AI-003.

### 3.4 Context-reduction estimate

Onboarding via this system is **read ~3 short documents (AI-001/002/003, ~a few thousand tokens total) + a task-specific handful**, versus reconstructing state by replaying the equivalent of **eight full engineering directives** of conversation (the audit + 7 spec/governance build-outs — on the order of hundreds of thousands of tokens, most of it irrelevant to any single new task). The practical reduction for a typical resuming session is **roughly one to two orders of magnitude** in context, with *better* fidelity (the docs are curated and current; conversation history is noisy and unindexed). The system also removes the hard dependency on conversation history existing at all — a new session with an empty context can fully onboard.

### 3.5 How future Claude Code sessions should start (from now on)

> **Start every Party Night session by reading `docs/ai/AI-001`, then `AI-002`, then your task's row in `AI-003`. Run the `AI-009 §4` pre-work checklist. Do not load conversation history or the whole repo. End by producing an `AI-004` handoff and updating `AI-002` if a milestone completed.**

That instruction is the entire startup protocol. Consider placing a one-line pointer to it in the repo's root `README.md` and/or `CLAUDE.md` so it's the first thing any tool surfaces (recommended follow-up, noted for the Project Owner).

### 3.6 Consistency statement

This system is consistent with the Constitution, governance suite, and all specs. It introduces no product rules, contradicts nothing, and is structured to *point* rather than *restate* — so it cannot become a second source of truth. `PN-GOV-006` and `PN-GOV-020` remain authoritative; this category is their fast-access, living-state complement.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial AI collaboration index & Final Review under Directive 008. |
