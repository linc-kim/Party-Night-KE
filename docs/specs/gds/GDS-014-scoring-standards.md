| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-014 | Scoring Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** How games compute, present, and resolve scores — consistently and fairly across the platform.

**Related docs:** GDS-012 (competitive), GDS-006 (Timer/Voting engines), PRS FR-OFF-005 (offline client scoring), PN-GOV-001 §3.5 (server authority).

---

## Mandatory Scoring Rules

| ID | Rule | Source |
|---|---|---|
| SC-01 | A game's scoring model is stated precisely and testably in its spec (GDS-002 §5.1). | GDS-002 |
| SC-02 | Offline/local scores are client-computed (correct in that context); online-competitive scores are server-authoritative. | PRS FR-OFF-005, NFR-SEC-003 |
| SC-03 | There is exactly one source of truth for a given score within a session — no shadow/parallel score copies (retires audit DEBT-005). | PN-GOV-004 §1.2 |
| SC-04 | Ties are explicitly resolved by a stated rule; "tie" is never an unhandled state. | GDS-002 §3.3 |
| SC-05 | Difficulty-weighted scoring (e.g., trivia easy/medium/hard → 1/2/3) uses a shared mapping, not per-game magic numbers where a shared one applies. | GDS-006 E-06 |
| SC-06 | Score presentation never adds latency to timed play — the countdown never waits on a score animation. | PN-KB-008 §2, GDS-003 |
| SC-07 | Casual scoring never imposes ranking pressure on opt-out players (PN-KB-004 §4). | GDS-012 CMP-01 |

## Score Types

- **Point accumulation** (trivia, Kenya-at-50): sum of awards.
- **Round wins / eliminations** (Mafia, Impostor): outcome-based, not point-based.
- **No-score / preference** (WYR, NHIE): distribution shown, no winner unless a mode opts in.

A game declares which type it uses; the type drives the match-completion screen (GDS-003 MatchComplete).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial scoring standards under Directive 006. |
