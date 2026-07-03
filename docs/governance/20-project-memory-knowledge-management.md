| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-020 | Project Memory & Knowledge Management Guide | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Party Night's institutional knowledge lives in several systems that must not duplicate or contradict each other. This document defines what belongs where, so a future session (or the Project Owner) always knows which artifact is authoritative for a given question.

**Related docs:** All PN-GOV-* documents (this is the map of the map). Especially PN-GOV-002 (Master Project Index), PN-GOV-006 (AI Collaboration Guide), PN-GOV-008 (Decision Log), PN-GOV-007 (ADR Template).

---

## 1. The Knowledge Taxonomy

| System | Answers | Authoritative for | Not for |
|---|---|---|---|
| **Constitution + governance docs** (`docs/governance/`) | "What are the rules?" | Process, standards, non-negotiables | Specific product decisions, specific bugs |
| **ADRs** (`docs/adr/`) | "Why was this specific architectural choice made, and what did we consider?" | Deep rationale for Tier 3 (and some Tier 2) decisions | Day-to-day small decisions (too heavyweight) |
| **Decision Log** (PN-GOV-008) | "What was decided, quickly?" | Fast-scan index of all Tier 2+ decisions, with or without a full ADR | Deep rationale (link to the ADR instead if one exists) |
| **Risk Register** (PN-GOV-010) | "What could go wrong, and what's the status?" | Known risks, their mitigation state | Resolved bugs (those belong in the Changelog once fixed) |
| **Technical Debt Register** (PN-GOV-016 §5) | "What's suboptimal, and why haven't we fixed it yet?" | Known shortcuts and their paydown status | Bugs (fix those, don't register them as debt) |
| **Changelog** (PN-GOV-009) | "What shipped, and when?" | User/stakeholder-facing history of releases | Internal engineering rationale (that's the Decision Log/ADRs) |
| **Product/design specs** (`docs/specs/` — future) | "What is this feature supposed to do?" | Intended behavior, ahead of implementation | Implementation details (that's the code + Coding Standards) |
| **`PARTY-NIGHT-ENGINEERING-AUDIT.md`** | "What was the state of the code before governance existed?" | Historical baseline, frozen in time as of 2026-07-03 | Current state — always re-verify against live code before trusting an audit claim, per the standard rule that a snapshot is not the same as current truth |
| **AI assistant's persistent memory** (outside this repo, in the assistant's own memory system) | "What does the assistant already know about this project and how the Project Owner likes to work?" | Cross-session continuity of *working relationship* facts (preferences, standing context) | Anything that should be visible to a human reading the repo — if it matters to the project, it belongs in the repo's own governance/decision artifacts, not only in the assistant's private memory |
| **Code comments** | "Why does this specific line/function work this way?" | Non-obvious local rationale (PN-GOV-005 §8) | Architectural rationale (too easily lost/orphaned when code moves — use an ADR or Decision Log entry instead) |

## 2. The Critical Rule: No System Is a Substitute for Another

The audit's core failure pattern — a decision existing only in someone's head or in an AI session's now-vanished context — is what this taxonomy exists to prevent. Concretely:
- An architectural rationale that lives only in a chat transcript and never reaches an ADR **does not count as documented**, no matter how thorough the conversation was.
- A risk identified in conversation but never added to the Risk Register **does not count as tracked**.
- A "we decided X" that isn't in the Decision Log **does not count as decided** — the next session has no way to know, and will re-litigate it or contradict it.

## 3. Update Triggers

See PN-GOV-006 §8 (Session Start/End Protocol) for the concrete checklist. Summarized here as the memory-management view of the same rule: **any session that generates knowledge worth having next time writes it into the correct system before ending**, using the taxonomy in §1 to pick the right one.

## 4. Retention & Archival

- Nothing in the knowledge systems is deleted. Deprecated/superseded documents move to `docs/archive/` (PN-GOV-003 §4) with their status marked, not removed from the repository.
- The Decision Log and ADRs are append-only by design (PN-GOV-008, PN-GOV-007 §5) — history is corrected by adding a new entry that supersedes, never by editing the past.

## 5. Onboarding Path (Human or AI, New to the Project)

To get full context on Party Night from zero, in order:
1. `docs/governance/02-master-project-index.md` — what exists.
2. `docs/governance/01-project-constitution.md` — the non-negotiables.
3. `docs/governance/06-ai-collaboration-guide.md` — how work actually happens here (even for a human contributor, this doubles as the practical process guide).
4. `PARTY-NIGHT-ENGINEERING-AUDIT.md` — the historical baseline of the code, understanding this is a snapshot, not current truth.
5. Recent Decision Log entries and any `Accepted` ADRs relevant to the area of interest.
6. The Risk Register and Technical Debt Register, to know what's already known to be fragile.
7. Any product/design specs (once they exist) for the specific feature area.

This is the same order specified operationally in PN-GOV-006 §1 — repeated here because "how do I get context on this project" and "how does an AI session start work" are the same question asked by two different audiences, and both deserve the same answer.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial guide adopted under Directive 002. |
