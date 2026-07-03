| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-001 | Game Design Philosophy | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The design-level convictions every Party Night game inherits — the "how a Party Night game must feel and behave" that sits below the product philosophy (PN-KB-002) and above any individual game's spec.

**Related docs:** PN-KB-002 (Product Philosophy), PN-KB-003 (Core Principles), PN-KB-008 (UX & Design Philosophy), PRS-002 (Vision outcomes). This document does not restate those — it derives game-design consequences from them.

---

## 1. What a Party Night Game Is

A Party Night game is a **structured excuse for a group of people to interact** — the mechanics exist to produce laughter, tension, or connection between the people in the room, not to be admired as mechanics. This has a hard design consequence: a game whose fun lives primarily on the screen (elaborate visuals, solo optimization, deep single-player systems) is a worse fit for this platform than a simpler game whose fun lives in the room, between players. Screen-centric brilliance is not the goal; people-centric structure is.

## 2. The Five Design Convictions

1. **Comprehensible in one card.** A first-time player (The Newcomer, PN-KB-004 §2) must grasp what to do from the first screen of actual play, with zero rules reading. If a game needs a tutorial to be playable, it is too complex for Party Night's core; it must be redesigned or reduced.
2. **The phone is furniture (PN-KB-002 §5).** The device mediates the game; it is not the entertainment. Every design decision is measured by how little attention the screen demands relative to the people around it.
3. **Designed for the real room.** Dim light, one hand, a device passed between people, mild intoxication — the literal operating conditions (PN-KB-002 §6). A mechanic that requires steady precision, careful reading, or quiet concentration is a design smell for this platform even if it would be unremarkable elsewhere.
4. **Nobody is trapped or humiliated.** Every game gives every player a graceful, penalty-light way to pass, skip, or exit (The Skeptic, PN-KB-004 §2). No game's fun is built on coercing a reluctant player or publicly broadcasting who lost (PN-KB-006 §5).
5. **The same game, two homes.** Every game must be describable as one logic that runs both offline pass-the-phone and (where applicable) online, per the transport-agnostic requirement (PRS-009 FR-PLT-006). A game designed as "online-first with an offline mode bolted on" violates the platform's founding order (PN-KB-003 §4).

## 3. Fun Model — What We Optimize For

Party Night games optimize for **shared-moment density**: the number of "everyone reacts at once" beats per minute of play. A 50-second Kenya-at-50 round that produces six group reactions is better-designed, by this platform's standard, than a mechanically deeper mode that produces one. This is the design-level expression of the product's rejection of solo-engagement metrics (PN-KB-002 §2): we do not optimize for time-on-device; we optimize for reactions-per-gathering.

## 4. The Fairness Conviction

Fairness in a party game is felt, not proven. A game is "fair" here when no player feels the outcome was arbitrary or rigged against them in a way that damages the mood. For casual play this is a low bar met by transparent rules; for competitive play (GDS-012) it becomes a hard requirement backed by server authority (PN-GOV-001 §3.5). The two contexts are different products (PN-KB-004 §4) and this framework never lets competitive rigor make casual play feel like a rated match.

## 5. Design Anti-Patterns (Rejected Platform-Wide)

- **Rules-explanation dependency** — a game that can't be understood without a host explaining it.
- **Solo grind loops** — daily streaks, solo progression treadmills (OOS-07).
- **Loser spotlight** — mechanics whose payoff is publicly marking who failed (PN-KB-006 §5).
- **Precision gates** — small targets, timing windows, or fine motor requirements as core mechanics (PN-KB-008 §3).
- **Silent settings** — a configurable option that doesn't actually change play (audit RISK-005; PRS FR-SET-001).
- **Coercion mechanics** — any mechanic that penalizes exiting/skipping so heavily that a reluctant player feels trapped.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial game design philosophy under Directive 006. |
