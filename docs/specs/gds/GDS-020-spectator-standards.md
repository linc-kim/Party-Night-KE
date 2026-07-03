| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-020 | Spectator Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Design rules for spectating in-progress matches — **flagged as a capability not in the PRS or Blueprint**, with specific privacy hazards that must be designed for.

**Related docs:** PRS NFR-SEC-005 (room-scoped state), PN-KB-006 §4 (not a social-browsing platform), GDS-004 (Spectating player state), GDS-006 E-13, GDS-000 §Final Review.

---

## ⚠ Capability Flag

Spectating is **not specified in the PRS or Platform Blueprint.** It is a new online capability (a Spectator Engine, E-13, Conceptual). It is flagged in GDS-000 §Final Review as requiring a PRS addition + Project-Owner decision (**OD-9, new**) before any game relies on it.

## Two Distinct Spectator Cases

1. **Eliminated-player spectating** (in-room continuity): a Mafia player voted out watches the rest. This is close to existing behavior (dead players stay in the room) and is the *lower-risk* case (GDS-004 Spectating state).
2. **Third-party spectating** (non-participants watching a match, e.g., a tournament audience): higher-risk — introduces an audience, privacy exposure, and moderation surface. This is the case that most needs Project-Owner scoping and most risks drifting toward "audience platform" (against PN-KB-006 §4).

## Conditional Design Rules (apply *only if* approved)

| ID | Rule | Rationale |
|---|---|---|
| SP-01 | A spectator view **strips private information** (hidden roles, secret words) — a spectator must never see what would break the game for players. | M-04 constraint, NFR-SEC-005 |
| SP-02 | Third-party spectating is opt-in for the players/room, never automatic exposure of a private game to an audience. | PN-KB-006 §4 |
| SP-03 | Spectator surfaces do not become a general-audience browsing feed of strangers' games. | OOS-01, PN-KB-006 §4 |
| SP-04 | Spectating carries a moderation surface (audience conduct) governed by the future Community Spec, not built ad hoc. | PN-KB-006 §3, PRS FR-MODC |
| SP-05 | A game declares spectator compatibility and its private-info-stripping approach in GDS-002 §7.6, or opts out. | GDS-002 |

## Recommendation

Eliminated-player in-room spectating (case 1) is a natural, low-risk extension worth a modest PRS requirement. Third-party/audience spectating (case 2) should be deferred until tournaments genuinely need it and the Community Spec exists to govern its moderation. Recorded as **OD-9** in GDS-000.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial spectator standards under Directive 006 — flagged beyond-PRS; two cases separated by risk. |
