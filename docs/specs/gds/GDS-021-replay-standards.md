| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-021 | Replay Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Design rules for two distinct things the word "replay" can mean — **"play again" (exists today) vs. "recorded match replay" (a new capability not in the PRS)** — and to keep them from being conflated.

**Related docs:** GDS-003 (Replay lifecycle state), GDS-006 E-12 (Match Replay Engine), PN-GOV-019 §3 (privacy), GDS-000 §Final Review.

---

## Two Meanings of "Replay" — Do Not Conflate

1. **"Play Again"** (exists today, every game): restart the same game with the same players/settings and fresh content, from the `MatchComplete`/`Rewards` → `Replay` → `Setup` transition (GDS-003). This is a **mandatory, existing** flow — every game supports it (GDS-002 §5.4). No new capability.
2. **"Recorded Match Replay"** (does not exist): capturing a match's course to re-watch later. This is a **new capability not in the PRS or Blueprint** (Match Replay Engine E-12, Conceptual). Flagged in GDS-000 §Final Review (**OD-10, new**).

## Rules for "Play Again" (mandatory, Stage 0)

| ID | Rule | Source |
|---|---|---|
| RP-01 | Every game supports "play again": same players/settings, freshly shuffled/regenerated content. | GDS-002 §5.4, existing behavior |
| RP-02 | "Play again" is a smooth in-app restart, not a jarring full-page reload (retires the audit pattern where some games `window.location.reload()`). | Audit (Impostor already does this well — reference pattern) |
| RP-03 | "Play again" preserves the player set and consent state appropriately (18+ consent re-confirmation per FR-SAF-005). | PRS FR-SAF-005 |

## Rules for "Recorded Match Replay" (conditional, if approved)

| ID | Rule | Source |
|---|---|---|
| RR-01 | A recorded replay stores outcomes/events, never raw private information (roles, secret words) or edgy content specifics. | GDS-015 ST-04, PN-GOV-019 §3 |
| RR-02 | Replays are owner/participant-scoped; not a public browsing feed. | OOS-01, PN-KB-006 §4 |
| RR-03 | Offline/guest play produces no stored replay (no account = no server record). | GDS-010 OFF-05 |

## Recommendation

"Play again" needs nothing new. "Recorded match replay" should be **deferred** — it adds storage, privacy, and moderation surface for a benefit that is speculative at this stage, and it is exactly the kind of vertical feature PN-KB-009 §2 says to defer until horizontal growth justifies it. Recorded as **OD-10** in GDS-000.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial replay standards under Directive 006 — separates existing "play again" from beyond-PRS "recorded replay". |
