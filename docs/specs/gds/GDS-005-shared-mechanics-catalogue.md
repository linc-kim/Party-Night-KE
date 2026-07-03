| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-005 | Shared Mechanics Catalogue | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Model and classify the reusable *mechanics* — the recurring shapes of play — across Party Night's current and planned games, so a new game selects mechanics from this catalogue (GDS-002 §7.2) rather than reinventing them. This is analysis, not implementation.

**Related docs:** GDS-006 (engines that realize some of these mechanics), PN-BP-001 §4 (Shared Mechanics taxonomy this expands), PN-KB-005 §4, GDS-026 (mechanic taxonomy).

**Sourcing:** "Games that use it" draws from the current live catalog (Impostor, Mafia, Truth-or-Dare, WYR, NHIE, Do-or-Drink, Dare-or-Dare, Naughty, Charades/Heads-Up, Kenya-at-50, 5-Second-Rule, the Unajua trivia modes) and plausibly-planned games. Where a mechanic is used by ≥3 games it is a strong shared-system candidate (Rule of Three, PN-GOV-004 §1.3) and marked ⭐.

---

## Mechanic Format

Each entry: **Description · Purpose · Games · Shared behaviour · Extension points · Constraints.**

---

### M-01 · Prompt Card Deck ⭐
- **Description:** A shuffled deck of text prompts shown one at a time; player acts on the current card, advances to next.
- **Purpose:** Endless, low-setup content delivery with intensity tiers.
- **Games:** Truth-or-Dare, WYR, NHIE, Do-or-Drink, Dare-or-Dare, Naughty (6+ games).
- **Shared behaviour:** shuffle, advance, avoid recent repeats, intensity filtering, skippability.
- **Extension points:** card type badges, per-card metadata (options for WYR, sober-alt for Do-or-Drink), vote overlays.
- **Constraints:** every card individually skippable (GDS-001 §2.4); 18+ decks gated (PRS FR-SAF-*); infinite-deck reshuffle must not repeat last N (existing `useInfiniteCards` pattern).

### M-02 · Turn Rotation ⭐
- **Description:** Passing "who acts now" around the player set in a defined order.
- **Purpose:** Structure and fairness — everyone gets a turn.
- **Games:** nearly all (swipe games, Charades, Kenya-at-50, 5-Second, Impostor deal).
- **Shared behaviour:** order determination, advance, wrap, round counting.
- **Extension points:** team-based rotation, skip-eliminated, random vs. fixed order.
- **Constraints:** engine-owned (Turn Engine, GDS-006); must handle a player leaving mid-rotation (GDS-004 §3).

### M-03 · Countdown Timer ⭐
- **Description:** A visible clock counting down within a round, with urgency states.
- **Purpose:** Pressure, pacing, shared "time's running out" tension.
- **Games:** 5-Second-Rule, Charades/Heads-Up, Kenya-at-50, Impostor clue/discussion, trivia.
- **Shared behaviour:** start, tick, urgency thresholds (color/haptic), zero-behavior.
- **Extension points:** configurable duration, pause/resume, per-phase timers, dot vs. bar display.
- **Constraints:** must respect motion-latency rule (a timed round can't wait on animation, PN-KB-008 §2, GDS-014); accuracy ±100ms (PRS NFR-PERF-005).

### M-04 · Hidden Role / Secret Information ⭐
- **Description:** Players hold private information (a role, a secret word) unknown to others.
- **Purpose:** Deduction, bluffing, social tension.
- **Games:** Mafia (roles), Impostor (secret word). Planned: more social-deduction games.
- **Shared behaviour:** private assignment, hold-to-reveal delivery, protection from other players/spectators.
- **Extension points:** number of hidden players, role variety, information asymmetry type.
- **Constraints:** private info must never leak via shared client state, especially online (PRS NFR-SEC-005) or to spectators (GDS-020).

### M-05 · Voting ⭐
- **Description:** Players collectively choose a target/option; tally resolves it.
- **Purpose:** Group decision, accusation, preference expression.
- **Games:** Mafia (day vote), Impostor (accusation), WYR (preference tally).
- **Shared behaviour:** cast, tally, majority/plurality resolution, tie handling, weighted votes (Mayor ×2).
- **Extension points:** public vs. private (pass-phone) voting, weighted votes, abstention.
- **Constraints:** tie handling mandatory (GDS-002 §3.3); online votes server-tallied for competitive (PN-GOV-001 §3.5).

### M-06 · Hold-to-Reveal
- **Description:** Player presses and holds to privately view secret content; releasing hides it.
- **Purpose:** Pass-the-phone privacy — only the holder sees their info.
- **Games:** Mafia role cards, Impostor word cards.
- **Shared behaviour:** press-hold-release, "viewed" acknowledgment, pass-phone progress dots.
- **Extension points:** re-view allowed, per-player deal sequencing.
- **Constraints:** a companion to M-04; the reveal must be genuinely private in the room's physical context.

### M-07 · Judged Guess (Q&A)
- **Description:** One player answers a prompt; a human judge marks correct/incorrect; points follow.
- **Purpose:** Trivia and knowledge play without automated answer-matching.
- **Games:** Kenya-Quiz, General-Quiz, Bible-Trivia; Kenya-at-50 checklist mode.
- **Shared behaviour:** show question, optional hint/reveal, human judge buttons, point award by difficulty.
- **Extension points:** hint vs. reveal modes, timer on/off, difficulty multipliers, checklist-after-round vs. live.
- **Constraints:** host-judged (no reliable auto-grading of free speech); difficulty→points mapping per GDS-014.

### M-08 · Act-and-Guess (Charades family)
- **Description:** One player conveys a hidden word (acting/describing) while others guess against a timer.
- **Purpose:** Physical, high-energy group participation.
- **Games:** Charades, Reverse Charades, Unajua Heads-Up, Kenya-at-50.
- **Shared behaviour:** word reveal to actor only, correct/pass, score, timer.
- **Extension points:** motion (tilt) input vs. buttons, reverse (group acts) mode, team scoring.
- **Constraints:** word must meet distance-legibility (GDS-008); motion input always has a button fallback (PRS FR-A11Y-006).

### M-09 · Reaction / Speed Answer
- **Description:** Players must produce answers fast under a short clock.
- **Purpose:** Pressure comedy — easy task made hard by the clock.
- **Games:** 5-Second-Rule. Planned: rapid-fire variants.
- **Shared behaviour:** short timer, judged success/fail, hot-seat rotation.
- **Extension points:** configurable seconds, category packs, dot vs. bar countdown.
- **Constraints:** never a fine-precision reaction gate (GDS-001 §2.3) — pressure comes from recall speed, not motor timing.

### M-10 · Team Rotation
- **Description:** Play alternates between teams, each getting equal turns.
- **Purpose:** Team competition structure.
- **Games:** Kenya-at-50, Reverse Charades.
- **Shared behaviour:** team turn order, per-team scoring, equal-turns guarantee.
- **Extension points:** rotating describer within a team, 2–6 teams.
- **Constraints:** must guarantee equal turns (fairness, GDS-001 §4); win-by-score-target or by-rounds.

### M-11 · Elimination
- **Description:** Players are removed from winning contention as play proceeds.
- **Purpose:** Escalating stakes, deduction consequence.
- **Games:** Mafia. Planned: other deduction/last-standing games.
- **Shared behaviour:** eliminate, move to Eliminated/Spectating (GDS-004), win-check on remaining set.
- **Extension points:** elimination cause (vote, night-kill), revive mechanics, spectate-after.
- **Constraints:** eliminated players are never spotlighted as losers (PN-KB-006 §5); must remain in the room experience.

### M-12 · Simultaneous / Preference Vote (no-wrong-answer)
- **Description:** Everyone answers the same prompt at once; the interest is the spread, not correctness.
- **Purpose:** Reveal the group to itself; conversation fuel.
- **Games:** WYR, NHIE.
- **Shared behaviour:** collect responses, show distribution, no scoring pressure.
- **Extension points:** finger-down tracking (NHIE), % bars (WYR).
- **Constraints:** must not become a scored/ranked mode unless opted in (PN-KB-004 §4).

### M-13 · Safe-Word / Escape Hatch
- **Description:** An always-available, penalty-free way to opt out of a prompt or the session.
- **Purpose:** Safety and consent in edgier content.
- **Games:** Naughty, Dare-or-Dare; conceptually available to all 18+ games.
- **Shared behaviour:** configurable safe word, always-visible, no-questions skip.
- **Extension points:** per-game wording, penalty-card handling.
- **Constraints:** mandatory for 18+ (PRS FR-SAF-003/004); never coercively penalized.

## Planned / Future Mechanics (Modeled, Not Yet Used)

These appear in the directive's mechanic list and are plausible for future games; modeled here so a future game that needs them extends the catalogue rather than inventing:

| ID | Mechanic | Note / new-capability flag |
|---|---|---|
| M-F1 | Drawing | Requires a drawing-input capability + (online) canvas sync — **not in current PRS/Blueprint; flagged GDS-000**. |
| M-F2 | Word building | Grid/letter mechanic; offline-friendly; no new platform capability. |
| M-F3 | Grid movement / board position | Board games (Ludo exists but unrouted — audit DEBT-009); no new capability, but needs a board-state model. |
| M-F4 | Ball physics / real-time simulation | Sports-style; real-time loop — heavy; **flag as needing new capability if pursued**. |
| M-F5 | Pattern matching | Memory/match games; offline-friendly. |
| M-F6 | Territory control / resource management | Strategy games; needs persistent game-state model; **competitive-strategy is a category expansion, flag for PRD confirmation**. |
| M-F7 | Simultaneous real-time action | Requires low-latency online sync — **flag as needing TAS-level real-time capability**. |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial shared mechanics catalogue under Directive 006. 13 active mechanics + 7 modeled future mechanics. |
