| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-012 | Competitive Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The design rules for a game's *competitive* mode — the opt-in, ranked/points-bearing form — kept rigorously separate from casual play. Stage 3.

**Related docs:** PRS-014 (progression), PN-KB-004 §4 (casual vs competitive are different products), PN-KB-005 §7-8, GDS-013 (tournaments), GDS-014 (scoring).

---

## The Central Rule: Two Products, One Game

Casual and competitive are **different emotional products wearing the same mechanics** (PN-KB-004 §4). Competitive rigor (server authority, strict fairness, ranking) must never leak into casual play and make a Tuesday-night session feel rated. Every competitive feature is **opt-in**; the identical game remains playable with zero competitive structure, forever (PRS FR-TRN-001).

## Mandatory Competitive Rules

| ID | Rule | Source |
|---|---|---|
| CMP-01 | Competitive mode is opt-in; the casual form of the game is never removed or degraded by it. | PRS FR-TRN-001, PN-KB-004 §4 |
| CMP-02 | All competitive outcomes (scores, rankings, results) are computed and validated server-side. | PN-GOV-001 §3.5, PRS NFR-SEC-003 |
| CMP-03 | Competitive fairness is a hard requirement (not the "felt fairness" of casual): deterministic rules, no client-manipulable state, transparent tiebreaks. | GDS-001 §4, GDS-014 |
| CMP-04 | Competitive results never publicly shame losers; ranking surfaces omit loser-spotlight statistics. | PN-KB-006 §5, PRS FR-PRF-005 |
| CMP-05 | No competitive advantage is purchasable (no pay-to-win). | PRS FR-PP-002, PN-KB-005 §8 |
| CMP-06 | A game declares competitive compatibility (yes/no/conditional) in its spec (GDS-002 §7.4); not all games are competitive, and that is fine. | GDS-002 |

## Which Games Should Be Competitive?

Not all. Games with clear, server-verifiable outcomes (trivia, timed word games, deduction with a definite winner) suit competition. Games whose value is conversation and self-revelation (WYR, NHIE) largely do **not** — forcing competition onto them would damage what makes them work (M-12 constraint, GDS-005). A game opting out of competitive is a valid, common, correct choice.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial competitive standards under Directive 006. |
