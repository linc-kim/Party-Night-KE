| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-BP-001 | Platform Blueprint | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Model Party Night as a complete software platform — its layers, boundaries, capabilities, dependencies, and evolution — sitting between the Knowledge Base (why) and the formal specification library (how). Every future PRD, Game Design Spec, Technical Architecture Spec, and implementation must align with this document.

**Related docs:** `docs/knowledge-base/` (PN-KB-000 through 009 — this Blueprint does not restate their reasoning, it references it), `docs/governance/` (PN-GOV-001 through 020 — this Blueprint does not restate enforceable rules, it references them), PN-GOV-002 §2b (registration).

**Position in the documentation hierarchy:** Knowledge Base (why) → **this Blueprint (what shape)** → Specifications (how, not yet written). This document does not carry Constitutional or governance enforcement weight on its own — it is architectural and product modeling. Where it states something already governed elsewhere (offline-first, server-authoritative multiplayer, web-first), it cross-references rather than duplicates, per PN-GOV-004 §1.2.

**Amendment note:** §9 (Offline / Online Relationship) and §10 (Product Boundaries) are the sections explicitly designated canonical/non-negotiable by the directive that created this document. Amending them requires the same Project-Owner sign-off weight as a Constitutional amendment (PN-GOV-001 §7), even though this document is otherwise Tier 2-amendable (PN-GOV-004 §2). The rest of this document evolves at Tier 2 as the platform matures.

---

## 1. Executive Overview

**What Party Night is, as a platform:** a modular, offline-first social gaming platform in which every game is a swappable, self-contained module served through a shared foundation — identity (optional), rooms, scoring, content delivery, and, eventually, real-time multiplayer. The offline single-device experience and the online platform experience are designed as two first-class deployments of the *same* underlying game logic, not two products that happen to share a name.

**What it is not, as a platform:** it is not a monolithic application where each game is hardcoded into its own bespoke flow with its own copy of shared logic — which is, concretely, the architecture the engineering audit found in the current codebase (triplicated game registries, four independent Button implementations, duplicated shuffle functions). It is also not an infrastructure-first project: no backend, database, or real-time transport exists today, by design, until the module boundary between games and shared systems is solid enough to build on (PN-GOV-004 §1.3, Rule of Three).

**Why it exists as a platform, not just an app:** the product vision (PN-KB-001 §2–3) requires supporting a growing catalog of games, growing content packs, and eventually online multiplayer, tournaments, and community — none of which a single flat, hardcoded app can sustain without the exact failure mode already diagnosed in the audit (RISK-004: triplicated registries; DEBT-001 through DEBT-012). "Platform" is not aspirational branding here — it is the specific architectural response to a specific, already-observed failure.

**Who it serves:** the audiences, personas, and use cases defined in PN-KB-004 — this document does not restate them, it exists to make sure the platform's structure can actually deliver on what they need (The Host's reliability, The Newcomer's zero-friction entry, The Regular's depth, The Skeptic's safety).

## 2. Platform Vision — Staged Evolution

Each stage is a genuine prerequisite for the one after it, not a parallel initiative. Building stages out of order recreates the exact structural debt the governance suite exists to prevent.

| Stage | Name | What it adds | Why it must come after the prior stage |
|---|---|---|---|
| 0 | **Offline-First Foundation** (current) | Single device, no accounts, no server, ~16 games, local card/data, install-as-PWA | — (the starting point) |
| 1 | **Structural Consolidation** | Single game registry (PN-GOV-013), shared UI kit, Game SDK extracted per Rule of Three (§6 below) | Not a new user-facing capability — a maturation of Stage 0's architecture. Every later stage depends on games being genuinely modular; building online multiplayer against today's flat, duplicated screens would bake server-authoritative logic into a still-shifting foundation (see §14, Risk 1). |
| 2 | **Online Multiplayer** | Rooms, real-time sync, server-authoritative scoring for existing/new games, play across devices instead of pass-the-phone | Requires Stage 1's Game SDK to exist — online play is "the same game logic, driven over a network instead of local dispatch," not a separate implementation (§9). Requires a server to exist at all, which nothing before this stage does. |
| 3 | **Competitive Ecosystem** | Party Points, tournaments, matchmaking, leaderboards | Requires Stage 2's server authority — Party Points and tournament results are worthless without it (PN-GOV-001 §3.5, PN-KB-007 §7). Requires Stage 2's identity/rooms to have real online players to compete. |
| 4 | **Community & Live Operations** | Deep Discord integration, content pack pipeline, seasonal events, moderation tooling | Needs Stage 2/3 to have given the community something ongoing to gather around beyond individual offline play — a live-ops calendar with nothing "live" to operate is premature. |
| 5 | **International Expansion** | New cultural content packs (Nigerian, Ugandan, diaspora, etc.), following the "deep and specific" standard (PN-KB-009 §3) | Content work can begin earlier, in parallel, since it doesn't strictly depend on online infrastructure — but *full* localization (region-specific community, local live-ops) benefits from Stage 4's tooling being proven first. |

## 3. Platform Pillars

Permanent structural commitments — not features, but categories of responsibility the platform always carries, each justified against Party Night specifically rather than asserted as generic best practice.

| Pillar | Why it's permanent |
|---|---|
| **Offline Gameplay** | The founding product identity (PN-GOV-001 §3.2, PN-KB-003 §8). Never sunset, never demoted to legacy status. |
| **Online Multiplayer** | Serves the "can't be in the same room" use case (PN-KB-003 §4) — extends reach without replacing the room. |
| **Content** | The actual differentiator (Sheng, Kenyan culture, local specificity) — arguably the platform's real moat, more than any code (per the original engineering audit's finding). |
| **Game Modularity** | Not user-facing, but foundational — the pillar that lets every other pillar scale without the triplication failure mode recurring (PN-GOV-004 §1). |
| **Community** | The "second product" (PN-KB-002 §7) — where the party continues after the phone goes down. |
| **Competitive Ecosystem** | Serves The Regular persona's need for depth (PN-KB-004 §2) without ever making casual play feel scored (PN-KB-004 §4). |
| **Trust & Safety** | Elevated to its own pillar, not folded into "security," because of this project's own history (RISK-001 — a built-but-unreachable consent gate). Consent, age-gating, and moderation are permanent, first-class platform responsibilities. |
| **Administration & Operations** | The control plane that runs everything above once live — content updates, moderation actions, live-ops scheduling, support. |
| **Analytics & Insight** | A deliberately *constrained* pillar — exists to inform responsible decisions, never to justify solo-engagement optimization (PN-KB-002 §2) or to silently contradict the "no data collected" commitment (PN-GOV-019 §3). |
| **Accessibility & Responsiveness** | Cross-cutting — not a feature of any one pillar, but a requirement every other pillar must satisfy (PN-GOV-004 §3, PN-KB-008 §4). |

## 4. Capability Map

Organized by domain. Each entry states responsibility and current maturity — this Blueprint does not pretend capabilities exist that don't; several domains below are 100% conceptual today.

| Domain | Responsibility | Current status |
|---|---|---|
| **Identity** | Establishes who a player is, if they choose to be known at all — optional, never required for core play | Does not exist. Fully conceptual, Stage 2. |
| **Profiles** | Persistent player data (display name, preferences, history) for players who opt in | Does not exist. Stage 2+. |
| **Rooms** | The online equivalent of "everyone gathered around one phone" — session lifecycle, membership, invites | Does not exist. Stage 2. Conceptually already present offline as the in-memory `GameContext` session — Stage 2 generalizes this online. |
| **Matchmaking** | Connects players (public or friend-based) into a Room for a specific game | Does not exist. Stage 3 (public matchmaking depends on enough concurrent players to exist, which depends on Stage 2 shipping first). |
| **Game Engine / Game SDK** | The shared contract every game module is built against (state, timers, turns, scoring hooks) | Does not exist as a formal SDK. Today, each game reimplements its own version of this. Extraction target for Stage 1 (§6). |
| **Tournament Engine** | Bracket/ranking structure layered on top of existing games | Does not exist. Stage 3. |
| **Party Points** | Server-authoritative currency/points ledger | Does not exist. Stage 3, and only ever server-authoritative (PN-GOV-001 §3.5). |
| **Content Packs** | Delivery and versioning of card/word decks and themed content | Exists today only as static, bundled JS data files (`src/data/`). Evolves into a real pipeline in Stage 4/5. |
| **Friends** | Lets a player find and play with people they already know online | Does not exist. Stage 2/3. Constrained: exists to support playing *together*, never to become a general social graph (PN-KB-006 §4). |
| **Moderation** | Two distinct sub-responsibilities: in-app content gating (consent/age, permanent, already governed by PN-GOV-019 §1) and community conduct moderation (Discord + future UGC, built only once UGC exists, PN-KB-006 §3) | In-app gating: built but currently disconnected (RISK-001). Community conduct: does not exist. |
| **Notifications** | Cross-surface alerts (in-app, and potentially push/Discord) for things a player has opted into | Does not exist. Constrained: must never become an engagement-maximizing push-notification pattern (§14, Risk 2). |
| **Admin** | Operates the platform — content management, live-ops scheduling, moderation oversight, platform health | Does not exist as a distinct surface. Stage 4+. |
| **Payments** | Handles any monetary transaction, *if* the business model ever includes one | Does not exist. Business model is explicitly undecided (PN-KB-005 §5) — this domain is a conceptual placeholder only, deferred entirely to the future PRD. See the boundary condition in §9. |
| **Analytics** | Informs product decisions with aggregate, disclosed data | Does not exist. Currently constrained by the "no data collected" commitment (PN-GOV-019 §3) — any instantiation is Tier 3 and requires simultaneous user-facing copy changes. |
| **Discord Community** | External integration — the official player community (PN-KB-006 §1) | Exists as a stated intention, not yet built/integrated. |
| **Support** | Resolves player-facing issues (lost progress, disputed results, account problems) | Does not exist. Stage 3+ (meaningful only once accounts/competitive features exist). |
| **Settings** | Stores and applies player preferences (sound, vibration, motion, theme) | Exists today, but partially broken — several toggles are persisted and never consumed by gameplay (RISK-005, DEBT — see the engineering audit). Near-term work is fixing this, not building new. |
| **Offline Services** | Everything required for the app to function with zero network connection | Exists today — this *is* the current app. The permanent baseline every other domain is additive to. |
| **Online Services** | Everything requiring a live connection — rooms, matchmaking, sync, server-authoritative state | Does not exist. Stage 2+. |
| **PWA Services** | Install, update, offline caching, manifest, service worker | Exists today, and is the strongest part of the current implementation per the engineering audit. |

## 5. Product Layer Model

```mermaid
graph TD
    Infra["Infrastructure<br/>(hosting, DB, real-time transport — none exist today)"]
    Platform["Platform Services<br/>(Identity, Rooms, Matchmaking, Content Delivery, Notifications)"]
    Engines["Shared Engines<br/>(Timer, Turn, Voting, Role, Party Points, Achievement — see §6)"]
    SDK["Game SDK<br/>(the contract every game builds against)"]
    Games["Games<br/>(Impostor, Mafia, Truth or Dare, Charades, ...one module each)"]
    Community["Community<br/>(Discord, content requests, social presence)"]
    Ops["Operations<br/>(Admin, live-ops, moderation, support — cross-cutting)"]

    Infra --> Platform --> Engines --> SDK --> Games --> Community
    Ops -.->|"operates across every layer"| Infra
    Ops -.-> Platform
    Ops -.-> Engines
    Ops -.-> SDK
    Ops -.-> Games
    Ops -.-> Community
```

**Why this separation exists:** a layer may only depend on the layer(s) directly below it — never sideways into another module at the same layer, and never upward. This is the architectural expression of PN-GOV-004 §1.1 ("a game module never imports another game's internals") and PN-GOV-013 §3's import-boundary rule, generalized to the whole platform. A game (L4) may use the Game SDK (L3), but two games may never directly depend on each other; the Game SDK may use Shared Engines (L2) and Platform Services (L1), but never reach *up* into a specific game's logic.

**Honesty about current maturity:** as of this writing, Games (L4) exist today, but they bypass L1–L3 entirely — each game currently implements its own version of what L2/L3 should provide, because L2/L3 don't exist yet. This is not a contradiction of the model; it is the acknowledged starting condition the model is designed to converge toward, one Rule-of-Three extraction at a time (§6). Operations (Ops) is drawn as cross-cutting rather than strictly "above Community," correcting a linear reading of the layer order — an admin/moderation action can touch any layer directly (e.g., disabling a specific game module, or moderating a Room), so it is not simply "the layer above community."

## 6. Shared Systems

Every reusable system that should exist **only once** across the platform — named and scoped now so that when the Rule of Three (PN-GOV-004 §1.3, PN-KB-003 §1) is triggered for each, extraction happens into the right conceptual boundary instead of an ad hoc one. **Naming these systems here is not authorization to build them speculatively** — it is a conceptual map for when the governance-mandated extraction trigger fires. Maturity status is stated honestly per system, because several are already past the Rule of Three threshold in the current codebase, and pretending otherwise would misrepresent the platform's actual state.

| Engine | Owns | Maturity (as of this writing) |
|---|---|---|
| **Timer Engine** | Countdown/round-timer behavior — display, tick, urgency states | **Past the Rule-of-Three threshold already.** Proven independently in at least four places in the current codebase (Charades/Heads Up, Kenya at 50, Impostor's clue timer, 5 Second Rule). The most mature near-term extraction candidate. |
| **Turn Engine** | Whose-turn-is-it / player rotation | **Past the Rule-of-Three threshold already.** Independently implemented in `Gameplay.jsx`, `MafiaPlay`, and `ImpostorPlay`'s deal sequencing. |
| **Voting Engine** | Nomination, vote casting, tally, majority resolution | At the threshold — two proven implementations (Mafia's day vote, Impostor's accusation vote). Worth flagging as a near-term candidate once a third deduction-style game is built. |
| **Role Engine** | Secret-role assignment and the hold-to-reveal private-information pattern | At the threshold — two proven implementations (Mafia's role cards, Impostor's word cards). Same status as Voting Engine. |
| **Party Points Engine** | Server-authoritative point ledger | Zero implementations. Fully conceptual, Stage 3, and only ever built server-authoritative (PN-GOV-001 §3.5) — there is no "local-only" version of this engine by design. |
| **Achievement Engine** | Unlock/reward tracking tied to Party Points and/or game events | Zero implementations. Fully conceptual, Stage 3+. |
| **Tournament Engine** | Bracket structure, scheduling, ranking | Zero implementations. Fully conceptual, Stage 3. Depends on Room Engine and Party Points Engine (§8). |
| **Room Engine** | Online session lifecycle — who's in, invites/codes, connection state | Zero implementations. Fully conceptual, Stage 2. The online generalization of what `GameContext`'s in-memory session already does locally today. |
| **Notification Engine** | Cross-surface alerts for opted-in events | Zero implementations. Fully conceptual, and constrained — see §14 Risk 2 before this is ever designed in detail. |
| **Profile Engine** | Persistent player identity data, for players who opt in | Zero implementations. Fully conceptual, Stage 2+, and must remain additive (PN-KB-001 §5 — "Play Now, Ask Never"). |
| **Content Delivery** | How card/game content reaches the client | Exists today in primitive form — a static, bundled JS payload plus PWA precaching. Evolves into a real content-pack pipeline in Stage 4/5, not built from scratch. |
| **Settings Engine** | Storage and application of player preferences | Exists today, but broken — persisted values aren't consistently consumed by gameplay (see Capability Map, §4). Near-term work is a fix, not new construction. |

## 7. User Journey Models

Each journey lists the major interaction points, not exhaustive UX flows (that level of detail belongs to a future Game Design Spec / PRD).

**Guest** (no account — the only journey that exists in full today): open app → splash → home → pick a game → add local players → configure settings → play → scoreboard → optional install prompt. Entirely offline-capable, zero required steps beyond picking a game.

**Registered Player** (Stage 2+): creates an optional identity → profile/preferences available across devices → can join or create online Rooms → Party Points begin accruing (Stage 3) → content pack unlocks become visible.

**Returning Player**: if offline/no-account, the app simply remembers install state (PWA) — no journey beyond Guest's. If online/identified, the Home surface additionally shows continuation points (an unfinished tournament round, a live seasonal event, friends' activity) — but this additional surface is always additive, never a gate in front of the Guest path (§9).

**Host**: the "owns the phone" persona (PN-KB-004 §2) — creates a session (local pass-the-phone, or an online Room in Stage 2+), configures game settings, manages the consent flow for any adult-content game, ends or restarts the session.

**Competitive Player** (Stage 3): opts into ranked/competitive mode for a specific game, plays with server-authoritative scoring, views ranking/leaderboard placement.

**Tournament Player** (Stage 3): registers for a tournament via the Tournament Engine, is placed into a bracket by Matchmaking, plays scheduled matches, views results and any rewards via the Achievement/Party Points engines.

**Moderator** (Stage 4, community-facing — distinct from the engineering-review roles in PN-GOV-015, which govern *code changes*, not platform operation): reviews community conduct reports (Discord and, later, any in-app UGC surface), takes action per the community governance philosophy (PN-KB-006 §2), escalates anything touching safety-critical territory (age/consent) to the permanent, non-negotiable rules already governed in PN-GOV-019 §1 — a Moderator does not have authority to weaken those rules.

**Administrator** (Stage 4, platform-operations-facing): manages content pack publishing, monitors platform health, schedules live-ops events, holds elevated access across the Admin domain. Distinct from the "Project Owner" governance role (PN-GOV-001 §5) — an Administrator operates the live platform day to day; the Project Owner holds Tier 3 architectural/product authority. The two may be the same person at this project's current size, but the roles are conceptually separate and should be treated as such once the team grows.

**Support Staff** (Stage 3+): resolves player-facing issues — lost progress, disputed tournament results, account problems. Requires read access to Profile, Party Points, and Tournament data; explicitly does not require content-editing or moderation-action rights (separation of concerns from Administrator and Moderator).

## 8. Platform Dependency Graph

```mermaid
graph TD
    Identity --> Profiles
    Identity --> Rooms
    Identity --> Notifications
    Identity --> Moderation
    Profiles --> Friends
    Profiles --> Notifications
    Profiles --> Tournament
    Rooms --> Matchmaking
    GameSDK["Game SDK"] --> Rooms
    GameSDK --> Matchmaking
    GameSDK --> Tournament
    GameSDK --> PartyPoints["Party Points"]
    ContentDelivery["Content Delivery"] --> GameSDK
    PartyPoints --> Achievements
    PartyPoints --> Tournament
    PartyPoints --> Admin
    Achievements --> Tournament
    Rooms --> Tournament
    Matchmaking --> Tournament
    Moderation --> Admin
    Tournament --> Admin
    Tournament --> Support
    PartyPoints --> Support
```

**Reading the graph:** Identity, Rooms, and the Game SDK form the **foundation tier** — nearly everything else in Stage 3/4 depends on at least one of them, directly or transitively. This is the concrete, graph-level justification for the staged model in §2: Tournament cannot be built before Room, Matchmaking, Game SDK, Party Points, and Achievements all exist, because it depends on all five. Admin depends on almost everything but nothing depends on Admin — it is correctly a sink, not a source, consistent with its cross-cutting "operates across every layer" role in §5.

## 9. Offline / Online Relationship

**This section is the canonical reference for future implementation, per the directive that created this Blueprint. It elaborates the existing Constitutional and Knowledge Base commitments (PN-GOV-001 §3.2, §3.5; PN-KB-003 §8–9; PN-KB-007 §6) at platform-architecture granularity — it does not introduce a new rule, it makes the existing rule concrete enough to implement against.**

- **Offline mode** is not a reduced or fallback deployment of online — it is a complete, independent deployment target of the *same* Game SDK and game modules (§5, §6). A game module must be functionally playable with zero network calls, by construction, not by exception or special-casing.
- **Online mode** is additive: it layers Rooms, Matchmaking, real-time sync, and server authority on top of the *same* game logic — never a separate, parallel implementation. This is the specific reason the Game SDK (§5, L3) must define game state transitions in a transport-agnostic way: the same reducer/state-machine shape, driven either by local dispatch (offline) or by networked, server-validated dispatch (online). If a future game's logic cannot be described this way, that is treated as an architecture defect to fix, not a reason to fork the game into two implementations.
- **Progressive enhancement:** the presence of a network connection and an optional identity *unlocks* additive capability (Rooms, Party Points, social features) — it never gates the core play loop. A player who never creates an identity and never has a network connection has the complete Stage 0 experience, permanently.
- **Synchronization** is relevant only to identified/online sessions. Local device state (today's `sessionStorage`-based model) never *requires* sync to function — sync is an enhancement for players who opt into an account, never a requirement for anyone to keep playing.
- **Content delivery:** offline-available content is precached at install/update time (today's PWA model, §4). Online-only content packs may be fetched on demand — but any content explicitly marked as available offline must remain fully cacheable and, once downloaded, must keep working after a live-ops event window closes (PN-KB-009 §7). Content is never retroactively revoked from a device that already has it.
- **Authentication** is entirely optional for offline play; required only for online multiplayer, competitive features, and community identity. **No feature that exists in the free offline experience is ever moved behind authentication after the fact.** Doing so is treated as a violation at the same severity as a Constitutional amendment (PN-GOV-001 §3.2, §3.7) — it requires the same Tier 3, Project-Owner-explicit process, never a routine feature change.
- **Premium access**, if the future PRD ever defines one: must never gate access to any game or feature that exists today in the free offline experience. A premium tier may add new content, new games, or cosmetic depth — it may never restrict existing free offline capability. This is a boundary condition on any future monetization design, not a business-model decision itself (the business model remains explicitly deferred to the PRD, per PN-KB-005 §5).
- **Future expansion:** every future capability (tournaments, live-ops, community features) must state, as part of its own spec, how it behaves for an offline/no-account player — even when the honest answer is "this feature is simply unavailable to them, and that is acceptable because it is additive, not core." A spec that cannot answer this question has not adequately modeled the offline/online relationship and should not be approved.

## 10. Product Boundaries

**In scope, permanently:**
- Pass-the-phone offline party games (the founding, permanent core)
- Online multiplayer for existing and future game types
- Community, centered on Discord (PN-KB-006 §1)
- Competitive Party Points and tournaments, opt-in, layered on casual play (PN-KB-005 §7–8)
- Content packs — cultural depth, seasonal themes (PN-KB-005 §5, PN-KB-009 §3, §7)
- Admin/live-ops tooling required to operate all of the above

**Explicitly out of scope (non-goals):**

| Non-goal | Why |
|---|---|
| A general social network / feed-based product | Contradicts the Product Philosophy boundary in PN-KB-002 §2 and the Community Philosophy in PN-KB-006 §4 — Party Night makes gatherings better, it does not build an audience-browsing platform. |
| A real-money gambling platform | Party Points and tournaments are never designed around peer-to-peer real-money wagering. If real-world tournament prizes exist, they are awarded by the platform/sponsors, never wagered — this avoids gambling-regulation entanglement that would be inconsistent with the product's Family/Moderate intensity tiers existing alongside 18+ content in the same app. |
| A code-level third-party plugin platform | Explicitly deferred per PN-KB-009 §4 — content-level packs only, for the foreseeable future; code-level plugins carry security/trust costs disproportionate to this project's stage. |
| A standalone chat/messaging product | Any messaging capability exists to support a Room or party context — never as a product competing with WhatsApp or Discord itself. |
| An ad-supported or data-broker business model | Consistent with PN-GOV-019 §3's privacy commitment — no ad network integration, no data sale. |
| A native mobile application | Restated boundary from PN-GOV-001 §3.1 — web-first, forever. |

## 11. Scalability Model

Capability evolution, not infrastructure — infrastructure specifics (hosting, database choice, real-time transport technology) are explicitly Technical Architecture Specification territory and are not decided here.

| Stage | Capability profile |
|---|---|
| Current offline PWA | Single device, single session, no identity, no server, complete standalone experience |
| Early online platform | Optional identity, small-scale Rooms (invite/friend-code based — remote friends playing together), server-authoritative scoring for a subset of games, no public matchmaking yet |
| Growing multiplayer platform | Public matchmaking live, tournaments and Party Points economy operating, moderation tooling operational, content pack pipeline live, Discord deeply integrated |
| Large-scale production platform | Full competitive ecosystem mature, international content packs shipping, a continuously-running live-ops calendar, mature admin platform, mature support tooling |

## 12. Platform Operating Model

- **Content updates** — delivered through the Content Delivery capability (§4), versioned, and offline-cacheable per §9's constraint.
- **Game updates** — individual game modules update independently, consistent with the module boundary in §5/PN-GOV-013, versioned per PN-GOV-014.
- **Moderation** — in-app content gating (permanent, PN-GOV-019 §1) and community conduct moderation (built only once UGC/community surfaces exist, PN-KB-006 §3) remain distinct operational tracks with different owners (Moderator role, §7).
- **Seasonal events** — scheduled through the live-ops calendar; must respect the offline-content-persistence constraint in §9/PN-KB-009 §7.
- **Discord** — the community hub (§4, §6-adjacent); never gates a core feature (PN-KB-006 §1).
- **Community** — content requests, informal tournament organizing, light-touch reputation (PN-KB-006 §5).
- **Rewards** — reinforce social play, never solo grind (PN-KB-005 §6).
- **Support** — resolves player-facing issues via the Support Staff journey (§7).
- **Maintenance** — ordinary engineering maintenance remains governed by the existing suite (PN-GOV-011, 015, 016, 017, 018); this Blueprint does not re-specify those processes, only confirms they continue to apply at platform scale.

## 13. Future Expansion — Reserved, and Why

| System | Why deferred |
|---|---|
| Code-level plugin / third-party game system | Security/trust cost disproportionate to current stage (PN-KB-009 §4); content-level packs serve the same growth need at far lower risk. |
| Public/partner SDK | A distinct concern from the internal Game SDK (§6), which is allowed to make Party-Night-specific assumptions a public SDK could not (PN-KB-009 §5). Only considered after the internal SDK has matured through real use. |
| AI-generated dynamic content | Requires disclosure and moderation guardrails not yet built (PN-KB-009 §6) — deferred until the Moderation capability (§4) has a Stage 4+ maturity. |
| Real-money tournament prizes / sponsorships | Requires legal/regulatory groundwork not undertaken, and must preserve the "not a gambling platform" boundary (§10) — deferred pending that review. |
| Deep progression systems (guilds/clans, elaborate social hierarchies) | Vertical complexity deferred until horizontal growth (more games, more content) is proven, per PN-KB-009 §2's explicit ordering. |
| Multi-region infrastructure | Deferred until international content packs (§2 Stage 5) demonstrate real demand in a specific new market — infrastructure follows proven demand, not the reverse. |

## 14. Risks & Constraints

**Platform-level risks** (complementary to, not a replacement for, the engineering Risk Register in PN-GOV-010 — cross-reference, do not duplicate):

1. **Sequencing risk.** Building online multiplayer (Stage 2) before Stage 1's structural consolidation is genuinely complete risks baking server-authoritative logic into a still-shifting local architecture. Recommendation: Stage 1 must be verifiably complete (single registry live, Game SDK extracted per Rule of Three, existing duplication debt from PN-GOV-016 §5 paid down) before Stage 2 implementation begins in earnest — this is a sequencing recommendation for the Project Owner's roadmap, not an automatic gate this document can enforce.
2. **Engagement-drift risk.** The Analytics, Notifications, and Friends domains (§4) carry inherent risk of drifting toward the solo-engagement-optimization pattern explicitly rejected in PN-KB-002 §2. Recommendation: any future spec touching these domains must include an explicit statement of how the feature serves group play, not individual engagement, as a condition of approval.
3. **Undefined business model.** The Payments domain (§4) and any premium tier are entirely undecided. Recommendation: the PRD must resolve the business model before Payments is designed in any further detail; this Blueprint intentionally leaves it as a bounded placeholder (§9).
4. **Regulatory exposure.** Tournament/Party Points systems touch gambling-adjacent territory depending on prize structure (§10). Recommendation: legal review is a prerequisite before any real-world-value tournament is designed, not an assumption to defer indefinitely once the feature is otherwise ready.
5. **Moderation capacity risk.** Community moderation at scale is unproven for this project's current team size (PN-KB-006 §2). Recommendation: moderation tooling investment should scale with actual community size, mirroring the Rule of Three's anti-speculation spirit applied to community infrastructure rather than code.
6. **Assumption flagged for explicit confirmation:** this Blueprint assumes Stage 1 (structural consolidation) is completed *before* Stage 2 (online multiplayer) begins, rather than in parallel. If the Project Owner intends to parallelize online-platform work with the existing structural cleanup, that is a materially different risk profile and should be resolved via an explicit ADR before Stage 2 work is scheduled.

**Unresolved questions requiring future specification work:**
- Exact monetization/business model → **PRD**.
- Exact competitive structure (cachet-only vs. real prizes) and its regulatory posture → **PRD**, then **Game Economy Specification**.
- Real-time transport choice, identity/auth technical approach → **Technical Architecture Specification**.
- Auth and payment security baseline → **Security Specification**.
- Community moderation tooling scope and Discord integration depth → **Community Specification**.
- Whether Discord remains the permanent community home or bridges to an eventual in-app community layer → **PRD**, informed by PN-KB-006.

## 15. Traceability Matrix

For each specification listed, note: three (TAS, Security, Deployment) already have lighter-weight governance-level equivalents (PN-GOV-018, PN-GOV-019, and PN-GOV-017 respectively) that remain in force for the current offline PWA. The future specifications below are the platform-scale, multi-service successors to those, written when Stage 2+ work actually begins — not a duplication of the existing governance policies, an extension of them.

| Blueprint section | Primarily informs |
|---|---|
| 1. Executive Overview | PRD (framing, scope statement) |
| 2. Platform Vision | PRD (roadmap), all specs at a directional level |
| 3. Platform Pillars | PRD (feature prioritization rationale) |
| 4. Capability Map | GDS, TAS, Admin Platform Specification, Game Economy Specification (Party Points/Tournament/Content Pack rows) |
| 5. Product Layer Model | TAS, Design System Specification (Game SDK / shared UI boundary) |
| 6. Shared Systems | TAS, GDS (per-engine rules), Testing Specification (each engine's test boundary) |
| 7. User Journey Models | PRD, Community Specification (Moderator/Support journeys), Admin Platform Specification (Administrator journey) |
| 8. Platform Dependency Graph | TAS (build sequencing), Operations Specification (rollout order) |
| 9. Offline / Online Relationship | **TAS (canonical constraint)**, PRD, Deployment Specification |
| 10. Product Boundaries | PRD (explicit non-goals section), Game Economy Specification (gambling-adjacent boundary) |
| 11. Scalability Model | TAS, Deployment Specification, Operations Specification |
| 12. Platform Operating Model | Operations Specification, Community Specification, Admin Platform Specification |
| 13. Future Expansion | PRD (explicitly deferred roadmap items) |
| 14. Risks & Constraints | PRD, TAS, Security Specification, and PN-GOV-010 (Risk Register — cross-add platform-level risks there when Stage 2 work is scheduled) |
| 15. This matrix | All future specification work — the starting checklist for what still needs to be written |

---

## Final Review — Consistency Check

Per the directive governing this document: contradictions with existing Governance and Knowledge Base documents are surfaced and resolved explicitly here, not silently smoothed over during drafting.

**Tension 1 — Shared Systems (§6) vs. the Rule of Three (PN-GOV-004 §1.3, PN-KB-003 §1).** Naming twelve shared engines in detail could read as designing abstractions before they've been earned — exactly what the Rule of Three exists to prevent. **Resolution:** every engine in §6 is explicitly marked with its real maturity status (four are past the extraction threshold already, given proven duplicate implementations already in the codebase; the rest are marked fully conceptual with zero implementations). The section is framed as a conceptual map for *where* future extraction should land, not an instruction to build any of it now. This is consistent with, not a violation of, the governing rule — but it is a deliberate interpretation worth the Project Owner's explicit awareness.

**Tension 2 — Analytics, Notifications, and Friends domains (§4) vs. the rejection of solo-engagement optimization (PN-KB-002 §2).** These domains are common vectors for exactly the anti-pattern the Knowledge Base rejects. **Resolution:** each domain's description in §4 is scoped narrowly and defensively, and §14 Risk 2 makes the tension explicit with a mandatory approval condition for any future spec in this territory. Not resolved by omission — resolved by a standing gate.

**Tension 3 — Payments domain (§4) vs. the Knowledge Base's deferral of monetization strategy (PN-KB-005 §5).** Naming a Payments capability at all could be read as presupposing a monetization decision the KB explicitly reserved for the PRD. **Resolution:** the domain is described only as a conceptual, non-prescriptive placeholder, with an explicit boundary condition in §9 (premium access, if it exists, may never restrict existing free offline capability) — a constraint on the *shape* monetization could take, not a decision that it will exist or what form it takes. This is consistent with the KB's deferral, not a preemption of it.

**No other contradictions were found.** Every section of this Blueprint that overlaps thematically with existing Governance or Knowledge Base content (offline-first in §9, server-authoritative multiplayer in §6/§8, web-first boundaries in §10, Rule of Three in §6, the anti-solo-engagement stance across §3/§4/§14) cross-references the governing document rather than restating or reinterpreting it independently. Where this Blueprint adds detail, it is detail that elaborates an existing commitment at platform-architecture granularity — it does not introduce a new commitment that could conflict with one already made.

If the Project Owner disagrees with any of the three resolutions above, that disagreement should be treated as a Tier 2/3 discussion (PN-GOV-004 §2) and resolved — via an ADR if it changes how Stage 1/2 work is scoped — before implementation planning proceeds on the affected capability.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial Platform Blueprint adopted under Directive 004. |
