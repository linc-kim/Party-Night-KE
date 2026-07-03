| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-008 | Accessibility Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The game-design accessibility bar every game meets. Applies PRS-016 (functional accessibility) and PRS-005 §5 (conformance) to the specifics of party gameplay.

**Related docs:** PRS-016, PRS-005 §5 (NFR-A11Y), PN-KB-008 §4, GDS-007.

---

## Mandatory Accessibility Rules (every game)

| ID | Rule | Source |
|---|---|---|
| A11Y-01 | Meet WCAG 2.1 AA. | PRS NFR-A11Y-001 |
| A11Y-02 | Color is never the sole signal for turn, team, intensity, or correct/incorrect — always paired with shape/icon/text/position. | PRS NFR-A11Y-002 |
| A11Y-03 | Every interactive element has a programmatic accessible name. | PRS NFR-A11Y-003 |
| A11Y-04 | Content read at a distance (charades/word-reveal) meets the distance-legibility target on a phone at ~1 m. | PRS NFR-A11Y-004 |
| A11Y-05 | Any audio/haptic cue has a visual equivalent; nothing is conveyed by sound/haptics alone (party rooms are loud). | PRS NFR-A11Y-005, PN-KB-008 §5 |
| A11Y-06 | Motion-based input always has a non-motion (button) equivalent and respects the motion setting. | PRS FR-A11Y-006 |
| A11Y-07 | Respect OS reduced-motion; provide non-animated equivalents for state-carrying animation, without adding latency to timed moments. | PRS FR-A11Y-007 |
| A11Y-08 | Primary touch targets meet platform minimums and are one-hand operable. | PRS FR-A11Y-005 |

## Why This Is Non-Negotiable Here

Accessibility for a party game is not abstract compliance — it is what keeps the game from breaking down mid-round for a real person in a real room (PN-KB-003 §5). A charades word only one player can read, or a turn indicator only some players can perceive, breaks the *group* experience, not just one user's. Every rule above is verified as part of the Definition of Done for the game (PRS FR-A11Y-008, PN-GOV-011).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial accessibility standards under Directive 006. |
