| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-006 | Shared Engines Catalogue | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Catalogue the reusable *engines* that should eventually exist to realize the shared mechanics (GDS-005), each with responsibilities, consumers, boundaries, and honest current maturity. This is the game-design view of the Blueprint's Shared Systems (PN-BP-001 §6) — it does not re-decide their existence, it details their design-level contract.

**Related docs:** PN-BP-001 §6 (authoritative engine list + maturity), PN-GOV-004 §1.3 (Rule of Three — extraction trigger), GDS-005 (mechanics these serve), GDS-027 (dependency matrix).

**Critical framing (do not violate):** Naming an engine here is **not** authorization to build it. Per PN-GOV-004 §1.3 and PN-KB-003 §1, an engine is extracted only when the Rule of Three fires — from proven duplicate implementations, not from this catalogue. Maturity labels below are honest as of 2026-07-03 and match PN-BP-001 §6 where they overlap. This catalogue tells a future extraction *where the boundary should be*, not *that it should happen now*.

---

## Engine Format

**Responsibilities · Consumers · Inputs · Outputs · Boundaries · Maturity.**
Maturity: **Existing** (real, working) / **Duplicated** (past Rule-of-Three threshold; multiple ad-hoc copies exist, ripe for extraction) / **Partial** (exists but incomplete/broken) / **Conceptual** (zero implementations).

---

### E-01 · Timer Engine
- **Responsibilities:** countdown lifecycle, urgency states, pause/resume, zero-behavior callback.
- **Consumers:** M-03 (any timed game): 5-Second, Charades, Kenya-at-50, Impostor, trivia.
- **Inputs:** duration, tick granularity, urgency thresholds. **Outputs:** current value, urgency state, on-zero event.
- **Boundaries:** owns *timing*, not what happens at zero (the game decides). Must never block on animation (GDS-014).
- **Maturity:** **Duplicated** — independently implemented in ≥4 games (matches PN-BP-001 §6). Strongest near-term extraction candidate.

### E-02 · Turn Engine
- **Responsibilities:** turn order determination, advance, wrap, round counting, skip-eliminated, team rotation.
- **Consumers:** M-02, M-10 (nearly all games).
- **Inputs:** player set, order policy, team config. **Outputs:** current actor, round number, rotation events.
- **Boundaries:** decides *who acts*, not *what acting means*. Handles mid-rotation player departure (GDS-004 §3).
- **Maturity:** **Duplicated** — independent copies in swipe games, Mafia, Impostor (matches PN-BP-001 §6).

### E-03 · Prompt Card Engine
- **Responsibilities:** deck build/shuffle, advance, avoid-recent-repeats, intensity filtering, infinite reshuffle.
- **Consumers:** M-01 (6+ prompt games).
- **Inputs:** deck, intensity, avoid-last-N. **Outputs:** current card, exhaustion signal, stats.
- **Boundaries:** owns *card sequencing*, not card *rendering* or *scoring*. Gating (18+) is enforced upstream, not here.
- **Maturity:** **Duplicated/Partial** — `useInfiniteCards` and `cardSequence` exist and are good, but each prompt game still wires its own deck build. Ripe for consolidation.

### E-04 · Voting Engine
- **Responsibilities:** cast, tally, resolution (majority/plurality), tie handling, weighted votes.
- **Consumers:** M-05 (Mafia, Impostor, WYR).
- **Inputs:** voters, options, weights, resolution policy. **Outputs:** tally, result, tie flag.
- **Boundaries:** owns *counting*, not *consequences*. Online-competitive tally is server-authoritative (PN-GOV-001 §3.5).
- **Maturity:** **Duplicated** — two proven implementations (Mafia day vote, Impostor accusation). At threshold.

### E-05 · Hidden Role Engine
- **Responsibilities:** private assignment of roles/secret words, hold-to-reveal delivery, leak protection.
- **Consumers:** M-04, M-06 (Mafia, Impostor).
- **Inputs:** player set, role/word distribution. **Outputs:** per-player private assignment.
- **Boundaries:** owns *secret distribution & protection*, not deduction logic. Must guarantee no cross-player/spectator leak (PRS NFR-SEC-005).
- **Maturity:** **Duplicated** — Mafia roles + Impostor words. At threshold.

### E-06 · Trivia Engine
- **Responsibilities:** question sequencing, difficulty→points, hint/reveal modes, judged-answer flow.
- **Consumers:** M-07 (Kenya-Quiz, General-Quiz, Bible-Trivia, Kenya-at-50 checklist).
- **Inputs:** question deck, difficulty policy, help mode. **Outputs:** current question, points-on-correct, hint/answer.
- **Boundaries:** owns *question flow & scoring rules*, not the human judgment (host judges).
- **Maturity:** **Duplicated** — KenyaTrivia and QuizPlay are ~90% duplicated (audit DEBT-006). Clear extraction target.

### E-07 · Room Engine
- **Responsibilities:** online session lifecycle, membership, invites/codes, connection/reconnect, host migration.
- **Consumers:** all online games (GDS-009).
- **Inputs:** create/join requests, membership changes. **Outputs:** room state, membership events, connection state.
- **Boundaries:** owns *online session membership*, not gameplay. Offline has no Room Engine — the in-memory session is the local analog.
- **Maturity:** **Conceptual** — Stage 2 (matches PN-BP-001 §6). *Host migration is a responsibility not yet in the PRS — flagged in GDS-000/GDS-009.*

### E-08 · Party Points Engine
- **Responsibilities:** server-authoritative point ledger, earn/spend, anti-tamper.
- **Consumers:** GDS-017 integrations (Stage 3 games).
- **Boundaries:** server-authoritative only — no local variant by design (PN-GOV-001 §3.5).
- **Maturity:** **Conceptual** — Stage 3 (matches PN-BP-001 §6).

### E-09 · Achievement Engine
- **Responsibilities:** unlock tracking tied to group-play events and Party Points.
- **Consumers:** GDS-018 integrations.
- **Boundaries:** owns *unlock state*; only group-reinforcing achievements (OOS-07). Server-authoritative for competitive.
- **Maturity:** **Conceptual** — Stage 3.

### E-10 · Tournament Engine
- **Responsibilities:** bracket/ranking structure, scheduling, standings.
- **Consumers:** GDS-013 (tournament-compatible games).
- **Boundaries:** wraps existing games; never replaces the casual game (PN-KB-005 §7). Server-authoritative results.
- **Maturity:** **Conceptual** — Stage 3. Depends on E-07, E-08 (GDS-027).

### E-11 · Statistics Engine
- **Responsibilities:** collect and aggregate permitted per-game statistics.
- **Consumers:** GDS-015/016 (match history, profile stats).
- **Boundaries:** collects only the permitted, privacy-safe, group-oriented stats (GDS-015) — never solo-engagement telemetry (PN-KB-002 §2, PN-GOV-019 §3).
- **Maturity:** **Conceptual.** *Statistics collection at this depth is a capability the PRS only lightly touches (FR-PRF-004) — flagged in GDS-000.*

### E-12 · Match Replay Engine
- **Responsibilities:** record and re-present a match's course.
- **Consumers:** GDS-021 (replay-compatible games).
- **Boundaries:** records outcomes/events, not raw private information; privacy-scoped.
- **Maturity:** **Conceptual.** *Replay is a capability not in the PRS/Blueprint — flagged in GDS-000 as requiring a new PRS requirement + Project-Owner decision.*

### E-13 · Spectator Engine
- **Responsibilities:** deliver a privacy-safe live view of an in-progress match to non-players.
- **Consumers:** GDS-020 (spectator-compatible games).
- **Boundaries:** must strip private information (hidden roles/words) from the spectator view (GDS-020).
- **Maturity:** **Conceptual.** *Spectating is a capability not in the PRS/Blueprint — flagged in GDS-000.*

### E-14 · Notification / Profile / Content-Delivery / Settings Engines
- Cross-referenced from PN-BP-001 §6 (Notification: Conceptual; Profile: Conceptual; Content Delivery: Partial; Settings: Partial/broken). Games consume these via platform services (GDS-002 §7.3); their contracts are owned by the Blueprint/PRS, not re-specified here.

## Extraction Priority (Design Recommendation, Not a Build Order)

If/when Stage 1 structural consolidation proceeds, the **Duplicated** engines are the earned extractions, roughly in value order: **Timer → Turn → Trivia → Prompt Card → Voting → Hidden Role.** The **Conceptual** engines wait for their stage and, in several cases, for a Project-Owner decision on the underlying capability (E-11/12/13). This ordering is a recommendation for the future Technical Architecture Specification, not a mandate this document can issue.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial shared engines catalogue under Directive 006. 13 named engines + cross-referenced platform engines, each maturity-labeled. |
