| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-002 | Universal Game Specification Template | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The canonical template every individual game specification (a future `GDS-1xx` document) must fill in. After this framework exists, a new game is specified by **completing this template**, not by inventing a new document structure. Every field is mandatory unless explicitly marked *conditional* or *N/A-with-reason*.

**Related docs:** GDS-003 (lifecycle the template references), GDS-005/006 (mechanics/engines the template selects from), GDS-028 (the checklist that validates a completed template), GDS-029 (traceability).

**Rule:** A game specification that omits any mandatory field, or fills it with "TBD" without a linked open decision, is **incomplete** and cannot be approved (GDS-028). "N/A" is acceptable only with a one-line reason.

---

## How Individual Game Specs Are Numbered

Individual game specifications are `GDS-1NN-<game-id>.md` (e.g., `GDS-101-impostor.md`), leaving GDS-000..099 for this framework. The `<game-id>` matches the game registry key exactly (PN-GOV-013 §5) — folder, registry, and spec share one id, never drifting.

---

## The Template

Every game specification shall contain these sections, in this order.

### 1. Identity
- **1.1 Game ID** — registry key (must match `shared/registry/`, PRS FR-PLT-001).
- **1.2 Name** — display name.
- **1.3 Purpose** — one sentence: what shared moment this game exists to produce (GDS-001 §3).
- **1.4 Theme** — tone/aesthetic within the platform's visual identity (PN-KB-008 §6).
- **1.5 Category** — from the Game Taxonomy (GDS-025).
- **1.6 Intensity rating** — Family / Moderate / Spicy / 18+ (drives gating, PRS FR-CNT-002).

### 2. Players & Session
- **2.1 Supported player counts** — min/max, matching a registry entry.
- **2.2 Team support** — none / fixed teams / dynamic teams; if teams, how formed (references GDS-004).
- **2.3 Typical session length** — target minutes; used for content/pacing decisions.
- **2.4 Device mode** — single-device pass-around / online multi-device / shared-display; per PN-BP-001 §4.

### 3. Objective & Outcomes
- **3.1 Win condition(s)** — precisely stated, testable.
- **3.2 Lose / elimination condition(s)** — including "no losers" if the game has none.
- **3.3 Draw / tie handling** — explicit; ties are a required edge case, not an afterthought.

### 4. Structure
- **4.1 Round structure** — what constitutes a round; how many; how a round ends.
- **4.2 State machine** — the game's specific states, expressed as an extension of the Shared Game Lifecycle (GDS-003). Must state which shared states it uses unchanged and which it extends/overrides, with justification for any override.
- **4.3 Player flow** — the sequence a player experiences across a full session.
- **4.4 Turn flow** — how turn order is determined and advanced (references Turn Engine, GDS-006).
- **4.5 Timer behaviour** — every timed element: duration, source (setting vs. fixed), what happens at zero (references Timer Engine, GDS-006). Must respect GDS-014 timer-latency rule.

### 5. Scoring & Completion
- **5.1 Scoring model** — how points/results are computed, conforming to GDS-014.
- **5.2 Match completion** — how a full match ends and what the final screen shows.
- **5.3 Statistics collected** — from the permitted set (GDS-015); must justify each against the privacy/anti-solo constraints.
- **5.4 Replay flow** — how "play again" behaves (GDS-021 conditional; at minimum the local restart behavior).

### 6. Connectivity
- **6.1 Offline behaviour** — mandatory: how the game plays fully offline (GDS-010). A game with no offline story requires explicit Project-Owner justification (violates the default in PN-GOV-001 §3.2).
- **6.2 Online behaviour** — how the same logic runs online, if applicable (GDS-011); how it degrades on connection loss.
- **6.3 Reconnect / host-migration behaviour** — conditional on online support (GDS-009). *Note: host migration is a capability not yet in the PRS — see GDS-009 §host-migration and the Final Review flag in GDS-000.*

### 7. Platform Integration
- **7.1 Required shared engines** — selected from GDS-006.
- **7.2 Required shared mechanics** — selected from GDS-005.
- **7.3 Required platform services** — from the Blueprint capability map (PN-BP-001 §4).
- **7.4 Tournament compatibility** — yes/no/conditional, per GDS-013; if no, why.
- **7.5 AI-opponent compatibility** — yes/no/conditional, per GDS-019. *Conditional on the AI-opponent capability being approved — flagged in GDS-000.*
- **7.6 Spectator compatibility** — yes/no/conditional, per GDS-020, including how private information is protected from spectators. *Conditional on spectator capability approval — flagged in GDS-000.*
- **7.7 Party Points integration** — how (if at all) this game feeds Party Points, per GDS-017; must be server-authoritative and casual-safe.
- **7.8 Achievements supported** — from GDS-018; must be group-play-reinforcing (OOS-07).

### 8. Quality & Inclusion
- **8.1 Accessibility requirements** — game-specific application of GDS-008 (e.g., how a word-reveal game meets distance-legibility).
- **8.2 Difficulty & balancing** — per GDS-024; how the game stays fair across skill levels and player counts.
- **8.3 Localization considerations** — per GDS-023; what content is culture-specific and how it localizes (never literal translation, PN-KB-009 §3).
- **8.4 Content pack structure** — per GDS-022; how the game's content is packaged/versioned.

### 9. Robustness
- **9.1 Failure scenarios** — what can go wrong (player leaves mid-turn, deck empties, all players skip, timer fires with no input) and the defined behavior for each.
- **9.2 Edge cases** — minimum players, maximum players, single team, all-tie, refresh mid-round, etc.
- **9.3 Moderation & safety hooks** — how consent/age gating applies (PRS FR-SAF-*), and any conduct-moderation surface (GDS online games only).

## Field Applicability Matrix

Not every field is meaningful for every game; the template marks which may be N/A:

| Field | Mandatory always | May be N/A (with reason) |
|---|---|---|
| 1.x Identity, 2.x Players, 3.x Outcomes, 4.x Structure, 5.1 Scoring, 6.1 Offline, 7.1–7.3 Engines/Mechanics/Services, 8.1 Accessibility, 9.x Robustness | ✔ | |
| 6.2/6.3 Online/Reconnect | | If offline-only game |
| 7.4 Tournament, 7.5 AI, 7.6 Spectator, 7.7 Party Points, 7.8 Achievements | | If the game opts out (with stated reason) |
| 5.4 Replay, 8.3 Localization | | If genuinely inapplicable (rare) |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial universal template under Directive 006. |
