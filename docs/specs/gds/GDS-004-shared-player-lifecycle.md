| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-004 | Shared Player Lifecycle | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The canonical states an individual player passes through within a session, and the rules for adding, removing, teaming, and gracefully exiting players — shared across every game so player handling never gets reinvented per game.

**Related docs:** GDS-003 (game lifecycle this runs inside), PRS FR-GST-002 (offline player setup), GDS-009 (online membership), PN-KB-004 §2 (personas — esp. The Skeptic's graceful exit).

---

## 1. Player States

```mermaid
stateDiagram-v2
    [*] --> Added: enter/join
    Added --> Ready: confirmed present
    Ready --> Active: their turn / in play
    Active --> Waiting: turn passes
    Waiting --> Active: turn returns
    Active --> Eliminated: game rules eliminate
    Waiting --> Eliminated: game rules eliminate
    Eliminated --> Spectating: watch remainder (if supported)
    Active --> Left: leaves / removed
    Waiting --> Left: leaves / removed
    Left --> [*]
    Eliminated --> [*]
```

## 2. State Definitions

| State | Meaning |
|---|---|
| **Added** | Player entered (offline name entry / online join). Has identity within the session (color/avatar per PRS FR-GST-002). |
| **Ready** | Confirmed present and, for 18+ content, individually consented (PRS FR-SAF-002). |
| **Active** | It is this player's turn, or they are currently acting. |
| **Waiting** | In the game but not currently acting. |
| **Eliminated** | Removed from winning contention by game rules (e.g., voted out in Mafia) but still present in the room. |
| **Spectating** | An eliminated player watching the remainder. *Conditional on spectator support (GDS-020) — flagged as a capability beyond current PRS in GDS-000.* |
| **Left** | Player exited or was removed; no longer part of the session. |

## 3. Universal Player Rules

1. **Graceful exit always exists.** From `Active` or `Waiting`, a player can leave without a coercive penalty (PN-KB-004 §2 The Skeptic; GDS-001 §2.4). Leaving mid-turn is a defined failure scenario every game must handle (GDS-002 §9.1).
2. **Elimination is never humiliation.** A game may eliminate a player from winning, but the `Eliminated`/`Spectating` experience must not spotlight them as a loser (PN-KB-006 §5). Dead Mafia players watching quietly is the model; a "YOU LOST" broadcast to the group is the anti-pattern.
3. **Consent is per-player for 18+.** Every player individually reaches `Ready` through the consent flow before 18+ play; one player's consent never covers another (PRS FR-SAF-002).
4. **Turn assignment is engine-owned.** Which player becomes `Active` is decided by the Turn Engine (GDS-006), not reimplemented per game.
5. **Rejoin (online).** A `Left` player who disconnected (vs. deliberately quit) may return within the reconnect grace window as the *same* participant (GDS-009), not a new one.

## 4. Teams

- A game declares its team model in GDS-002 §2.2: **none**, **fixed** (assigned at Setup), or **dynamic** (formed/rotated during play, e.g., Kenya-at-50's rotating describer).
- Team membership is a property layered on the player lifecycle, not a separate lifecycle — a player is still `Added → Ready → Active/Waiting`, additionally tagged with a team.
- Team formation and rotation rules belong to the game's spec but must use shared team-rotation mechanics where they exist (GDS-005) rather than bespoke logic.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial shared player lifecycle under Directive 006. |
