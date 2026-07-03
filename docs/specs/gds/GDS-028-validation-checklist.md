| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-028 | Validation Checklist | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The formal checklist every individual game specification must pass before approval. A game spec is **incomplete** if any mandatory item fails. This is the gate between "a game was described" and "a game may be built."

**Related docs:** GDS-002 (the template being validated), all GDS standards docs, PN-GOV-011 (Definition of Done — this feeds it), PN-GOV-015 (approval workflow).

---

## How to Use

For each new game spec (`GDS-1NN-<game-id>`), walk this checklist. Every **MUST** item is required; a **MUST** failure blocks approval. Record the result in the game spec's own header or an attached validation note.

## A. Template Completeness (GDS-002)
- [ ] MUST — All mandatory template fields present (§1–9); no field is blank or "TBD" without a linked open decision.
- [ ] MUST — `Game ID` matches the registry key exactly (PN-GOV-013 §5).
- [ ] MUST — Category selected from GDS-025; intensity rating set.
- [ ] MUST — Any "N/A" field carries a one-line reason.

## B. Structure & Lifecycle (GDS-003/004)
- [ ] MUST — Game state machine is expressed as an extension of the Shared Game Lifecycle; overrides justified.
- [ ] MUST — `Setup` present if the game has any config or 18+ content.
- [ ] MUST — `Exit` reachable from every state.
- [ ] MUST — Player lifecycle handled (add/ready/active/waiting/leave); mid-turn leave defined.

## C. Outcomes & Scoring (GDS-014)
- [ ] MUST — Win/lose/tie conditions stated and testable; tie explicitly handled.
- [ ] MUST — Single source of truth for score; offline client-computed, online server-authoritative where competitive.

## D. Connectivity (GDS-009/010/011)
- [ ] MUST — Offline behavior specified; game fully playable offline (or Project-Owner-justified exception).
- [ ] MUST — If online: same transport-agnostic logic; additive-only; reconnect handled; the Additive Test passed (GDS-011).
- [ ] MUST — Private information leak-safe across players and (if spectator-enabled) spectators.

## E. Safety & Inclusion (GDS-008 / PRS FR-SAF)
- [ ] MUST — Accessibility rules A11Y-01..08 addressed for this game's specifics.
- [ ] MUST — If 18+: consent flow reachable and unbypassable; safe word; penalty-free skip.
- [ ] MUST — No loser-spotlight / no coercion mechanics (GDS-001 §5).

## F. Platform Integration (GDS-006/017/018)
- [ ] MUST — Required engines/mechanics/services selected from the catalogues, not reinvented.
- [ ] MUST — Party Points / achievements integration (or explicit opt-out) declared; if integrated, server-authoritative + group-reinforcing.
- [ ] MUST — Tournament/AI/spectator compatibility declared (yes/no/conditional); any "conditional" cites the relevant open decision.

## G. Content & Balance (GDS-022/023/024)
- [ ] MUST — Content pack structure, intensity tiering, and localization scope defined.
- [ ] MUST — Balancing across min/max players addressed; configurable settings actually affect play.

## H. Robustness (GDS-002 §9)
- [ ] MUST — Failure scenarios enumerated with defined behavior (player leaves, deck empties, all skip, timer fires empty).
- [ ] MUST — Edge cases enumerated (min/max players, single team, all-tie, refresh mid-round).

## I. Traceability & Governance
- [ ] MUST — Every requirement/behavior traces to a PRS requirement, GDS standard, or a logged open decision (GDS-029).
- [ ] MUST — No contradiction with Constitution, Knowledge Base, Blueprint, or PRS; any tension surfaced, not silently resolved.
- [ ] MUST — Nothing depends on an unapproved capability (AI/spectator/replay/drawing/real-time) without citing its open decision and marking the dependent feature as pending.

## Approval

A game spec passing every MUST item is eligible for the Tier 3 approval path (PN-GOV-015 §1) — spec approval is always Project-Owner sign-off (PN-GOV-006 §2). Passing this checklist is necessary but not sufficient; the Project Owner still approves.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial validation checklist under Directive 006. |
