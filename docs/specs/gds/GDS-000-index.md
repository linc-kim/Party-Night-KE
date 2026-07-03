| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-000 | Game Design Specification — Index & Final Review | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Entry point to the Game Design Specification framework library — its conventions, document map, and the Directive 006 Final Review (duplicated mechanics, conflicts, new-capability gaps, recommended amendments).

**Related docs:** PRS-000 (the requirements tier above), PN-BP-001 (Blueprint), GDS-002 (the template all game specs fill), PN-GOV-002 §2d (registration).

**Status:** Every GDS framework document is at **Review**, not Active — a specification requires explicit Project-Owner sign-off before binding (PN-GOV-006 §2). The framework is complete and internally consistent, awaiting that sign-off.

---

## 1. What This Library Is

The GDS framework (`docs/specs/gds/`, `GDS-000`–`GDS-029`) is the **universal design language every Party Night game inherits**. After this framework, a game is specified by *filling in the Universal Template* (GDS-002), not by inventing structure. This library defines the standards, lifecycles, shared mechanics/engines, taxonomies, and validation gate; it does **not** specify any individual game (those are future `GDS-1NN` documents). No implementation, APIs, or schemas — by directive.

## 2. Document Map

| Range | Docs |
|---|---|
| Foundation | GDS-001 Philosophy, GDS-002 Universal Template, GDS-003 Game Lifecycle, GDS-004 Player Lifecycle |
| Catalogues | GDS-005 Mechanics, GDS-006 Engines |
| Standards | GDS-007 UI/UX, GDS-008 Accessibility, GDS-009 Multiplayer, GDS-010 Offline, GDS-011 Online, GDS-012 Competitive, GDS-013 Tournament |
| Scoring & data | GDS-014 Scoring, GDS-015 Statistics, GDS-016 Match History |
| Integration | GDS-017 Party Points, GDS-018 Achievements |
| New-capability (flagged) | GDS-019 AI Opponents, GDS-020 Spectator, GDS-021 Replay |
| Content | GDS-022 Content Packs, GDS-023 Localization, GDS-024 Difficulty & Balancing |
| Taxonomy & deps | GDS-025 Game Taxonomy, GDS-026 Mechanic Taxonomy, GDS-027 Dependency Matrix |
| Gate & trace | GDS-028 Validation Checklist, GDS-029 Traceability Matrix |

## 3. Conventions

- Framework docs: `GDS-0NN`. Individual game specs: `GDS-1NN-<game-id>` (id matches registry, PN-GOV-013 §5).
- Numbered modular spec library, permitted under ADR-0004 — **no new naming conflict** (unlike the PRS, which had to resolve one).
- Every game spec fills GDS-002 and passes GDS-028 before approval.

## 4. Final Review (Directive 006 Mandate)

### 4.1 Duplicated mechanics that should become shared systems

The mechanics catalogue (GDS-005) identified mechanics used by ≥3 games (⭐), and the engines catalogue (GDS-006) labeled which are already past the Rule-of-Three threshold. **Concrete duplication already in the codebase that should consolidate into shared engines** (also mostly already in the audit's debt register — DEBT-002/003/005/006):
- **Timer** (E-01) — ≥4 independent copies.
- **Turn rotation** (E-02) — swipe games, Mafia, Impostor.
- **Trivia flow** (E-06) — KenyaTrivia and QuizPlay ~90% duplicated (DEBT-006).
- **Voting** (E-04) and **Hidden Role** (E-05) — two proven copies each.
- **Prompt card** (E-03) — `useInfiniteCards` exists but each prompt game rewires deck-building.

Recommendation: these are the earned Stage-1 extractions (GDS-006 extraction priority). This confirms and game-design-justifies existing debt items; no new debt entries needed beyond noting the extraction targets.

### 4.2 Conflicting game patterns

One genuine design tension surfaced, and it is **resolved by explicit rule, not by silently favoring one side**: **competitive rigor vs. casual feel.** Games like trivia want server-authoritative scoring and ranking (competitive), but the same games are played casually where ranking pressure would ruin the mood. Resolution: GDS-012's "two products, one game" rule — competitive is always opt-in and never leaks into casual (CMP-01). No unresolved conflict remains; but the Project Owner should be aware this tension will recur in every competitive-capable game spec and the rule must be held.

A second, milder pattern conflict: **preference games (WYR/NHIE) vs. scoring.** These have no natural winner. Resolution: M-12 constraint + GDS-014 "no-score/preference" type — they are explicitly allowed to have no scoring and to opt out of competitive/tournament (GDS-012, GDS-013). Not a defect; a declared category.

### 4.3 ⚠ Mechanics requiring NEW platform capabilities not covered by PRS/Blueprint

This is the most important output of the review. The directive asked for several standards (AI opponents, spectator, replay, plus mechanics like drawing and real-time) that **the PRS and Blueprint do not currently authorize.** I have written their framework standards but flagged each as beyond-scope and recommend a Project-Owner decision + PRS addition before any game depends on them. **New open decisions (extending the PRS's OD-1..7):**

| New OD | Capability | Framework doc | Recommendation | Key tension/risk |
|---|---|---|---|---|
| **OD-8** | AI opponents | GDS-019 | **Defer** unless a specific group-serving use (fill a deduction game short a player) is needed | ⚠ Direct tension with anti-solo-engagement (PN-KB-002 §2) — naive AI opponents turn Party Night into a solo game |
| **OD-9** | Spectating | GDS-020 | Eliminated-player in-room spectating: low-risk, worth a small PRS req. Third-party/audience spectating: defer to tournaments + Community Spec | Audience spectating risks "social-browsing platform" drift (PN-KB-006 §4) + privacy of hidden info |
| **OD-10** | Recorded match replay | GDS-021 | **Defer** — speculative vertical feature; "play again" (which exists) covers the real need | Storage + privacy + moderation surface for speculative benefit (PN-KB-009 §2 defers verticals) |
| **OD-11** | Drawing games | GDS-005 M-F1, GDS-025 | Defer unless a specific drawing game is planned; needs input + (online) canvas-sync capability | New input + real-time sync not in TAS scope |
| **OD-12** | Real-time / sports games | GDS-005 M-F4/F7 | Defer; needs low-latency real-time transport — a major architecture commitment | Heaviest capability; reshapes the TAS |
| **OD-13** | Host migration (online) | GDS-009 | Add to PRS when online multiplayer (Stage 2) is specified — distinct from reconnect (which IS in PRS) | Session-authority preservation, not player reconnect |
| **OD-14** | Strategy/board games (territory, resource) | GDS-005 M-F6, GDS-025 | Confirm with PRD whether competitive-strategy is a genre Party Night wants | Genre expansion beyond party-game core (PN-KB-002 §1) |

**None of these are resolved by this framework.** Each is a Project-Owner decision. The framework provides the *standards* so that *if* approved, the capability enters coherently — but no game spec may depend on OD-8..14 until decided.

### 4.4 Recommended amendments

- **PRS:** when Stage 2 online work is specified, add a host-migration requirement (OD-13) and an eliminated-player spectating requirement (OD-9 case 1) — the two lowest-risk, most-clearly-needed gaps.
- **Risk Register (PN-GOV-010):** consider adding a platform-design risk that the directive-requested capabilities (AI/spectator/replay) could be built reactively without the OD decisions — mitigated by GDS-028 checklist item I ("nothing depends on an unapproved capability").
- **No Constitution/KB/Blueprint amendment is required** — the framework fits within them; the gaps are additive future capabilities, not conflicts with existing rules.

### 4.5 Consistency statement

This GDS framework is internally consistent and consistent with the Constitution, Knowledge Base, Blueprint, and PRS. Every document cross-references its governing sources rather than restating them (no second source of truth, PN-GOV-004 §1.2). The one recurring design tension (competitive vs. casual) is resolved by explicit standing rule (GDS-012). The seven new-capability gaps (OD-8..14) are surfaced and flagged for Project-Owner decision, exactly as the directive required — **not silently treated as approved.** No individual game specification has been written, per directive.

## 5. What Happens Next

1. Project Owner reviews/approves this framework (moves Review → Active).
2. Project Owner decides OD-8..14 (or defers them explicitly).
3. Only then are individual game specs (`GDS-1NN`) written by filling GDS-002 and passing GDS-028 — starting, most sensibly, with the reference-quality existing games (Impostor, Mafia) to validate the template against reality before new games.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial GDS index & Final Review under Directive 006. 30 framework docs; 7 new-capability open decisions (OD-8..14) surfaced. |
