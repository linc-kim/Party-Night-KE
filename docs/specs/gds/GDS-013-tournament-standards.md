| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-013 | Tournament Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The design rules for wrapping games in tournament structure. Stage 3.

**Related docs:** PRS-012 §5 (TRN requirements), PN-KB-005 §7, GDS-010 E-10 (Tournament Engine), GDS-012 (competitive).

---

## Mandatory Tournament Rules

| ID | Rule | Source |
|---|---|---|
| TRN-01 | Tournaments are opt-in structure layered on existing games; the identical game is always playable with no tournament structure. | PRS FR-TRN-001, PN-KB-005 §7 |
| TRN-02 | Tournament results and standings are server-authoritative; no client can alter its own result. | PRS FR-TRN-003, PN-GOV-001 §3.5 |
| TRN-03 | Tournament rewards favor cultural cachet/bragging rights and cosmetic recognition; real-money/physical prizes are not implemented until the prize-posture + legal decision (OD-6) is resolved. | PRS FR-TRN-004, PN-BP-001 §14 Risk 4 |
| TRN-04 | Tournament result surfaces do not display shaming statistics about eliminated/losing players. | PRS FR-TRN-005, PN-KB-006 §5 |
| TRN-05 | A game declares tournament compatibility in its spec (GDS-002 §7.4); the Tournament Engine wraps compatible games without per-game bespoke bracket logic. | GDS-002, GDS-006 E-10 |

## Tournament Compatibility Criteria

A game is tournament-compatible if it has: a definite, server-verifiable winner per match; bounded, predictable match length (for scheduling); and fairness that holds under stakes (GDS-012 CMP-03). Conversation games (WYR, NHIE) are typically **not** tournament-compatible and declare so. Declaring incompatibility is a valid outcome, not a gap.

## Dependency Note

Tournaments depend on Rooms (E-07), Party Points (E-08), Achievements (E-09), and Matchmaking — see GDS-027 and PN-BP-001 §8. A tournament cannot be built before those exist; this is a sequencing fact, not a design choice.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial tournament standards under Directive 006. |
