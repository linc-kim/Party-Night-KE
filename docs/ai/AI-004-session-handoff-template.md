| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| AI-004 | Session Handoff Template | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The standard format a session produces when ending, so the next session (or the Project Owner) resumes instantly. A completed handoff is the bridge that replaces re-reading the whole conversation. Keep it factual and short.

**Where handoffs go:** the session posts the completed handoff to the Project Owner at end-of-session, and updates `AI-002` (Project State) for any milestone-level change. Handoffs are not archived as separate repo files unless the Project Owner asks — `AI-002` + the Decision Log are the durable record.

---

## The Template (copy, fill, delete unused rows)

```markdown
# Session Handoff — [date] — [one-line topic]

## Work completed
- [bullet: what was actually finished, not attempted]

## Files created
- [path — one-line purpose]

## Files modified
- [path — what changed and why]

## Decisions made
- [Tier 1/2/3] [decision] → logged as [DEC-NNNN / ADR-NNNN / none-needed]

## ADRs created
- [ADR-NNNN title — status] (or "none")

## Governance/state updates done
- [ ] Master Project Index (PN-GOV-002) updated if a doc changed status
- [ ] Decision Log / ADR written for Tier 2+ decisions
- [ ] Risk Register / Tech Debt updated if affected
- [ ] AI-002 Project State updated if a milestone completed
- [ ] Changelog updated if user-facing behavior changed

## Open questions (need Project-Owner input)
- [question — why it matters — what's blocked until answered]

## Blockers
- [anything preventing progress]

## Risks introduced / changed
- [new or changed risk → logged in PN-GOV-010?]

## Follow-up work (not done, should be)
- [item — priority]

## Recommended next directive / next session task
- [the single most sensible next step]
```

## Rules

1. **Truthful outcomes** (`PN-GOV` spirit): if tests failed or a step was skipped, say so here — never report unverified work as done.
2. **Point, don't duplicate:** reference DEC/ADR/risk IDs; don't paste their full content into the handoff.
3. **The checklist is mandatory:** the "Governance/state updates done" block mirrors `PN-GOV-006 §8` (session end protocol) — an unchecked box is a loose end for the next session.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial session handoff template under Directive 008. |
