| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-027 | Dependency Matrix | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Map what each game-design capability depends on — mechanics, engines, platform services, and stage — so build sequencing and "what must exist first" is explicit. Complements the platform-level dependency graph (PN-BP-001 §8) at game-design granularity.

**Related docs:** PN-BP-001 §8 (platform dependency graph), GDS-005 (mechanics), GDS-006 (engines), GDS-013 (tournament deps).

---

## Mechanic → Engine Dependencies

| Mechanic (GDS-005) | Requires engine (GDS-006) | Requires platform service (PN-BP-001 §4) |
|---|---|---|
| M-01 Prompt Card | E-03 Prompt Card | Content Delivery |
| M-02/M-10 Turn/Team | E-02 Turn | — |
| M-03/M-09 Timer/Reaction | E-01 Timer | — |
| M-04/M-06 Hidden Role/Reveal | E-05 Hidden Role | (online: Rooms) |
| M-05/M-12 Voting | E-04 Voting | (online: Rooms) |
| M-07 Judged Guess | E-06 Trivia | Content Delivery |
| M-08 Act-and-Guess | E-01, E-02 | Content Delivery |
| M-11 Elimination | E-02 + game logic | — |
| M-13 Safe-Word | (platform safety) | Safety/consent (PRS FR-SAF) |

## Capability → Prerequisite Chain (Stage-gated)

| Capability | Depends on | Earliest stage |
|---|---|---|
| Offline game (any) | E-01/02/03/04/05/06 as needed (all extractable from existing code) | 0/1 |
| Online multiplayer game | Room Engine (E-07) + Identity/Rooms services | 2 |
| Competitive mode | Online + server authority | 3 |
| Party Points integration | E-08 (server-authoritative) + Identity | 3 |
| Achievements | E-09 + E-08 + Identity | 3 |
| Tournament | E-10 + E-07 + E-08 + E-09 + Matchmaking | 3 |
| Statistics/Match history (rich) | E-11 + Identity + **OD-5 decision** | 3+ (gated) |
| Spectating | E-13 + E-07 + **OD-9 decision** | flagged (beyond PRS) |
| Recorded replay | E-12 + storage + **OD-10 decision** | flagged (beyond PRS) |
| AI opponents | AI capability + **OD-8 decision** | flagged (beyond PRS, tension) |
| Drawing games | drawing capability + (online) canvas sync + **new PRS req** | flagged (beyond PRS) |
| Real-time/sports games | low-latency real-time transport + **new PRS req** | flagged (beyond PRS) |

## Reading the Matrix

Anything requiring an **OD decision** or **new PRS req** cannot proceed to a game spec that depends on it until that decision/requirement exists (GDS-000). Everything in the Stage 0/1 rows is buildable from the existing codebase via Rule-of-Three extraction (GDS-006). This matrix is the game-design companion to the platform sequencing risk in PN-BP-001 §14 Risk 1 (Stage 1 before Stage 2).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial dependency matrix under Directive 006. |
