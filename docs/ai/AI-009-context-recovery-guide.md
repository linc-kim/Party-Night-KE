| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| AI-009 | Context Recovery Guide | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The exact, minimal procedure for a brand-new session to recover full working understanding — fast, with the least context — and validate it's safe to start. This is the operational heart of the continuity system.

---

## 1. Required Reading (every session, ~10 minutes)

1. **AI-001** — onboarding (what/why/rules in one pass).
2. **AI-002** — current state (what's done, what's open, what's next). Check its snapshot date.
3. **AI-003** — find your task's row; note the docs it lists.

That is the universal minimum. It replaces re-reading conversation history.

## 2. Task-Specific Reading (only what AI-003 lists for your task)

Read the rows AI-003 gives you — usually 3-6 targeted docs or sections, not whole libraries. Read *indexes first* (`PRS-000`, `GDS-000`, `GES-000`, `PN-KB-000`) and drill in only as needed.

## 3. Optional / On-Demand Reading (pull when a question arises)

- A specific ADR (`docs/adr/`) when you need the *why* behind a decision.
- The audit (`PARTY-NIGHT-ENGINEERING-AUDIT.md`) when touching legacy code.
- A register (`PN-GOV-010` risks, `PN-GOV-016 §5` debt) when your area might be affected.
- `PN-GOV-006` in full when doing anything Tier 2+ or unusual.

Do **not** pre-load these. Fetch on demand.

## 4. Pre-Work Validation Checklist (run before writing anything)

- [ ] I read AI-001 + AI-002 + my AI-003 task row.
- [ ] I know my task's **tier** (`PN-GOV-004 §2`). If Tier 3, I know an ADR + sign-off is required *before* implementing.
- [ ] I checked whether my area has an **open decision (OD)** blocking it (AI-002 §6). If so, I do not build past it.
- [ ] I checked whether my area is a **known risk/debt** item (AI-002 §7-8).
- [ ] My task touches **consent/age/safety?** → elevated review path, no exceptions (AI-008).
- [ ] My task could introduce a **second source of truth?** → stop, extend the existing one instead.
- [ ] I know which docs are **Active vs. Review** (I won't treat a Review spec as approved).
- [ ] I have a plan to produce an **AI-004 handoff** at the end.

If any box can't be checked, resolve it (read more, or ask the Project Owner) before starting.

## 5. Recovery Checkpoints (how to know you've recovered enough)

You have recovered sufficient context when you can answer, without re-reading:
1. What phase is the project in, and what's the next directive? (AI-002)
2. What are the 2-3 governing rules for my task area? (AI-001 §6, task docs)
3. Is anything blocking my task (an OD, a risk, a missing approval)? (AI-002)
4. What tier is my work, and what approval does it need? (`PN-GOV-004 §2`)

If you can't answer all four, read a little more before acting. If you *can*, start — you do not need the conversation history.

## 6. When the Docs Seem Stale or Contradictory

If AI-002's snapshot date is old, or a doc contradicts what you observe: **surface it, don't guess** (`PN-GOV-006 §3`). Re-verify against the Decision Log (`PN-GOV-008`) and Master Index (`PN-GOV-002`) — those are the most reliably-current sources — and flag the staleness to the Project Owner.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial context recovery guide under Directive 008. |
