| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-KB-004 | Player Understanding | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Who Party Night is for, in enough concrete detail that a future PRD can turn it into requirements without re-deriving it from scratch.

**Related docs:** PN-KB-001 (Vision), PN-KB-005 (Platform Knowledge — session types map to game taxonomy there).

---

## 1. Target Audiences

| Tier | Audience | Notes |
|---|---|---|
| Primary | Young-adult Kenyan social groups (roughly 18–35) — friend groups, house parties, campus/dorm settings, pregame gatherings | The audience the current content (Sheng, Kenyan public figures, local culture) is built for and validated against |
| Secondary | Diaspora Kenyans | Cultural-connection use case — Party Night as a piece of home, played anywhere in the world |
| Tertiary (expansion) | Broader East African / pan-African audiences | Reached through the same "go deep and specific" content strategy as the Kenyan catalog, not a generic pan-regional dilution (PN-KB-009 §3) |
| Future | General global party-game audience | Only after the localization pattern is proven repeatable — not a default assumption baked into today's architecture |

## 2. Player Personas

These are drawn directly from the shape of the existing game catalog and its actual design decisions (safe words, consent gates, host-facing settings screens) — not invented independently of the product.

**"The Host"** — Owns the phone. Opens the app, picks the game, is the de facto MC for the group. Their single biggest fear is public embarrassment: a crash, a broken setting, a game that doesn't work as advertised, in front of people they're trying to entertain. Every reliability requirement in PN-GOV-004/PN-GOV-011 exists, in human terms, to protect this person's evening.

**"The Newcomer"** — Has never used the app, is joining a gathering already in progress, and needs to understand the current game with zero explanation from anyone else in the room. This persona is why "no player should ever need to read instructions to start" (PN-KB-003 §3) is a permanent principle, not a nice-to-have.

**"The Regular"** — Has the app installed, knows most or all of the game catalog, and is the audience for depth: more content packs, seasonal events, Party Points, tournaments. Growth features (PN-KB-005 §6–8) are largely designed for this persona without ever making the app worse for The Host or The Newcomer.

**"The Skeptic"** — The one person in most groups who is hesitant about adult content, being put on the spot, or games that feel coercive. The existing safe-word and multi-layer consent design (however currently disconnected — see PN-GOV-010 RISK-001) exists specifically so The Skeptic can decline or exit any moment without friction or judgment. Designing for this persona is a permanent commitment, not an edge case to deprioritize.

## 3. Use Cases

| Use case | Shape |
|---|---|
| Pregame / house party | Medium-to-large group, moderate-to-spicy intensity games, music playing, energy needs sustaining over hours |
| Campus / dorm night | Smaller group, lower-stakes intensity, likely first-time players in the mix |
| Family gathering | Family-intensity games only (Charades, Kenya at 50, trivia) — the existing intensity-tagging system already encodes this distinction and must be preserved as content grows |
| Filler / waiting-around moment | Road trips, queue lines — quick, low-setup games (5 Second Rule is the existing archetype) |
| Remote hangout (future) | Friends not physically together — the primary use case online multiplayer exists to serve (PN-KB-003 §4) |

## 4. Session Types

**Solo play** — Deliberately not a core use case. Party Night is fundamentally a shared-device, shared-room experience; if a solo mode (e.g. a personal trivia leaderboard) is ever built, it must never receive design priority over group-session features, and success metrics must never conflate solo engagement with the product's actual purpose (PN-KB-002 §2).

**Party play** — The current, core mode. Every existing game is built for this. Remains the default assumption for all new game design.

**Competitive play** — Forward-looking: tournaments, ranked-adjacent systems, Party Points. Layered on top of casual games, never replacing the casual version of the same game (PN-KB-005 §7).

**Casual play** — The dominant mode today and the one that must never be made to feel "scored" or "ranked" unless a group explicitly opts into a competitive structure. A Tuesday-night Truth or Dare session and a tournament match are not the same product experience wearing the same skin — they are different modes with different emotional registers, and conflating them is a design mistake to avoid.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial Player Understanding document adopted under Directive 003. |
