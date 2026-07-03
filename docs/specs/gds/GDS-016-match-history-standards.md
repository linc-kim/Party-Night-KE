| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-016 | Match History Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** How completed matches are recorded and surfaced. Stage 3 (requires accounts). Behavioral rules only.

**Related docs:** GDS-015 (statistics limits apply), PRS FR-PRF-004, PN-GOV-019 §3, GDS-006 E-11.

---

## ⚠ Capability Note

Match history beyond a simple owner-visible list touches the same privacy gate as statistics (GDS-015 ⚠). PRS FR-PRF-004 authorizes owner-visible history for identified players; anything richer or shared is gated by OD-5 and flagged in GDS-000.

## Mandatory Match-History Rules

| ID | Rule | Source |
|---|---|---|
| MH-01 | Match history exists only for identified players and is visible to its owner by default; any public exposure is owner-opt-in. | PRS FR-PRF-004 |
| MH-02 | History never surfaces shaming data about co-participants. | PN-KB-006 §5, GDS-015 ST-03 |
| MH-03 | Offline/guest play produces no off-device history (no account = no server record). | PRS FR-GST-005, GDS-010 OFF-05 |
| MH-04 | History records outcomes/metadata, not private in-game information (roles, secret words, edgy content). | GDS-015 ST-04 |
| MH-05 | For competitive/tournament matches, the authoritative record is server-side (disputes resolved from it — supports Support role, PN-BP-001 §7). | PN-GOV-001 §3.5 |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial match history standards under Directive 006. |
