| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-010 | Offline Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The design rules guaranteeing every game's offline completeness — the platform's founding, permanent standard.

**Related docs:** PRS-010 (offline requirements), PN-GOV-001 §3.2, PN-KB-003 §8, PN-BP-001 §9.

---

## Mandatory Offline Rules

| ID | Rule | Source |
|---|---|---|
| OFF-01 | Every game runs to completion — setup, play, scoring, scoreboard, replay — with zero network connectivity. | PRS FR-OFF-001 |
| OFF-02 | Offline is the designed-first experience, never a degraded fallback; no game presents its offline form as a lesser version. | PRS FR-OFF-003, PN-KB-003 §8 |
| OFF-03 | All of a game's bundled content is available offline after first load. | PRS FR-OFF-002 |
| OFF-04 | Offline/local scoring is client-computed by design — the one context where client authority is correct. | PRS FR-OFF-005, PN-BP-001 §9 |
| OFF-05 | Offline play never requires, prompts for, or benefits from an account; account features are absent from the offline path, not disabled-and-visible. | PRS FR-OFF-006 |
| OFF-06 | A game's in-round state survives accidental refresh/close during offline play. | PRS FR-OFF-004 |
| OFF-07 | A game with no offline story requires explicit Project-Owner justification (violates the default). | PN-GOV-001 §3.2 |

## Design Consequence

Because offline is the default deployment target, a game must be *designable without a server*. Server authority (needed for online-competitive integrity) is layered on top of an already-complete offline game, never a prerequisite for the game to exist. A game whose core loop cannot function without a server has mis-modeled the platform (GDS-001 §2.5).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial offline standards under Directive 006. |
