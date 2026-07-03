| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-003 | Shared Game Lifecycle | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The canonical state machine every Party Night game shares. A game's own state machine (GDS-002 §4.2) is defined as an **extension** of this, not a reinvention — so the platform's shell (rooms, pause, rewards, exit) behaves identically across every game.

**Related docs:** GDS-004 (player lifecycle, which runs inside this), GDS-006 (Room/Timer/Turn engines that drive transitions), PN-BP-001 §9 (offline/online — both share this lifecycle).

---

## 1. The Canonical Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Created: create session/room
    Created --> Joining: open to players
    Joining --> Ready: all players ready
    Ready --> Setup: configure game
    Setup --> Gameplay: start
    Gameplay --> Paused: pause
    Paused --> Gameplay: resume
    Gameplay --> RoundComplete: round ends
    RoundComplete --> Gameplay: next round
    RoundComplete --> MatchComplete: final round done
    MatchComplete --> Rewards: award (competitive/online)
    Rewards --> Replay: play again
    MatchComplete --> Replay: play again (casual)
    Replay --> Setup: same players, new deck
    MatchComplete --> Exit: leave
    Rewards --> Exit: leave
    Paused --> Exit: abandon
    Exit --> [*]
```

## 2. State Definitions

| State | Meaning | Offline | Online |
|---|---|---|---|
| **Created** | A session exists; for offline this is instantaneous (open the game), for online a Room is created (GDS-009). | Instant, implicit | Room Engine creates room |
| **Joining** | Players are being added. Offline: local name entry (PRS FR-GST-002). Online: players join via invite/matchmaking. | Local player list | Room membership |
| **Ready** | All intended players are present and confirmed. Offline: host taps continue. Online: readiness handshake. | Host-gated | Per-player ready |
| **Setup** | Game configured (settings, teams, consent for 18+). Consent gating happens here (PRS FR-SAF-*). | ✔ | ✔ |
| **Gameplay** | Active play. Contains the game's own sub-states (GDS-002 §4.2). | ✔ | Server-authoritative for competitive (PN-GOV-001 §3.5) |
| **Paused** | Play suspended, resumable without state loss. | ✔ | ✔ (with reconnect grace, GDS-009) |
| **RoundComplete** | A round ended; interstitial before next round or match end. | ✔ | ✔ |
| **MatchComplete** | The full match is over; results shown. | ✔ | ✔ |
| **Rewards** | Party Points/achievements awarded — **online/competitive only**, server-authoritative. Skipped entirely in casual offline. | Skipped | ✔ (GDS-017/018) |
| **Replay** | "Play again" path — same players/settings, fresh content. | ✔ | ✔ |
| **Exit** | Session ends; return to home. Always reachable (PRS NFR-REL-002). | ✔ | ✔ |

## 3. Where Games May Extend or Override

**Games extend by adding sub-states inside `Gameplay`.** Impostor's deal→clue→discuss→vote→reveal, Mafia's night→day→vote, a swipe game's card-after-card — all live *inside* `Gameplay` as the game's own machine (GDS-002 §4.2).

**Rules on extension:**
1. A game **may not** skip `Setup` when it has any configurable option or any 18+ content (consent must have a home — PRS FR-SAF-001).
2. A game **may not** remove `Exit` reachability from any state (PRS NFR-REL-002).
3. A game **may** collapse `Joining`/`Ready` into one step for offline pass-the-phone (they're often the same tap), but the online form must keep them distinct.
4. A game **may not** enter `Rewards` in casual offline play — Party Points/achievements are online/competitive only (GDS-017 §rules).
5. A game **that overrides** any canonical transition must state why in GDS-002 §4.2; unjustified overrides fail validation (GDS-028).

## 4. Pause / Resume Contract

- Offline: pause must fully preserve in-round state; resume continues exactly. A forced app update must not destroy this without confirmation (PRS FR-PWA-004).
- Online: pause behavior and reconnect grace are governed by GDS-009. A disconnect enters a bounded grace window, not immediate `Exit`.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial shared game lifecycle under Directive 006. |
