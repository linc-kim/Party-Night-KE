| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-KB-005 | Platform Knowledge | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** What Party Night currently is, and the taxonomy by which it grows — the vocabulary future game design, content pipeline, and economy specs will build on.

**Related docs:** `PARTY-NIGHT-ENGINEERING-AUDIT.md` (source of the current-state inventory), PN-GOV-013 (Directory Structure — where this taxonomy becomes folders), PN-KB-004 (Player Understanding — session types map to taxonomy here).

---

## 1. Current Feature & Capability Inventory

As audited (2026-07-03): offline-first installable PWA; a player-setup flow shared across games; per-game settings screens; a shared scoring/leaderboard system (`GameContext`); sound and haptic feedback; device-tilt motion controls (Heads Up mode); light/dark theming (partially implemented); Android and iOS install prompts. No accounts, no backend, no online multiplayer, no payments, no analytics.

## 2. Game Catalog (Current)

Grouped as the product already groups them (Home screen categories):

**Group & Action Games** — Charades, Reverse Charades, Kenya at 50 (team word-race), the Unajua hub (Heads Up + Kenya Quiz + General Quiz + Bible Trivia), Mafia, Impostor.

**Party Pack** — 5 Second Rule, Truth or Dare, Would You Rather, Never Have I Ever, Do or Drink, Dare or Dare, Naughty Naughty.

*(Note: the audit found inconsistent game counts across the app's own surfaces — README says 11, the manifest says 12, the Home screen says 13, and the actual route table implies more depending on how the Unajua hub's sub-modes are counted. This document does not assert a false-precise number; the authoritative count belongs to the game registry once PN-GOV-013's target structure is built, and should be reconciled as part of that work.)*

## 3. Future Game Catalog — Taxonomy, Not a List

This document defines the *axes* new games are evaluated against, not specific new games (that's Game Design Spec territory):

| Axis | Values |
|---|---|
| Player count | Intimate (2–4) / Medium group (5–15) / Large party (16–20+) |
| Intensity | Family / Moderate / Spicy / 18+ |
| Mechanic shape | See §4 |
| Device mode | Single-device pass-around (current) / Multi-device online (future) / Shared-display team mode (Kenya at 50's pattern) |

## 4. Shared Mechanics Library (Taxonomy)

The recurring *shapes* of gameplay already proven across the current catalog — this is the vocabulary the future Game SDK (PN-GOV-004 §1.3) is eventually extracted from, once the Rule of Three is triggered again for a new shape:

- **Swipe-card prompt deck** — Truth or Dare, WYR, NHIE, Do or Drink, Dare or Dare, Naughty Naughty.
- **Hold-to-reveal private information** — Mafia's role cards, Impostor's word cards.
- **Pass-the-phone interstitial** — the "pass to [player]" screen pattern used across nearly every game with a turn order.
- **Phase-machine deduction** — Mafia, Impostor (deal → clue/night → discuss → vote → resolve).
- **Timer-pressure round** — 5 Second Rule, Charades/Heads Up, Kenya at 50.
- **Team score race** — Kenya at 50.
- **Trivia Q&A judge-flow** — Kenya Quiz, General Quiz, Bible Trivia.

A new game is expected to be describable as a combination of these shapes, or to introduce a genuinely new one deliberately (in which case that's a Tier 2+ decision worth its own ADR per PN-GOV-007, since it becomes a new entry in this taxonomy).

## 5. Content Pack Taxonomy

Future content packs (new decks/word lists) are organized along:
- **Intensity tier** — matching the existing Family/Moderate/Spicy/18+ system.
- **Cultural/regional pack** — Kenyan (current), future Nigerian/Ugandan/Tanzanian/diaspora packs, each built with the same "go deep and specific" standard as the Kenyan content (PN-KB-009 §3), never a generic pan-regional pack.
- **Thematic pack** — seasonal/holiday content (PN-KB-009 §7).
- **Monetization tier** — free vs. premium is explicitly a PRD/business-model decision, not decided in this document; this taxonomy only defines the *shape* packs take, independent of how they're eventually priced.

## 6. Reward Philosophy

Rewards (future) exist to reinforce **social** play, not individual grind. A reward for "your group finished a full Mafia game" is aligned with the product's purpose; a reward for "you opened the app 7 days in a row alone" is not — it's importing a solo-engagement pattern the product has explicitly rejected (PN-KB-002 §2). Any future reward system is evaluated against this test before being built.

## 7. Tournament Philosophy

Tournaments are **opt-in structure layered on top of existing casual games**, never a replacement mode. A group must always be able to play the exact same game with zero tournament structure, exactly as they do today. Tournament design should aim for cultural cachet and bragging rights as the primary reward, not assume cash prizes are required to make competition meaningful — consistent with the product's identity as a social facilitator, not a gambling-adjacent product.

## 8. Party Points Philosophy

Party Points, when built, exist to make continued play feel earned and shareable within a friend group or community — cosmetic unlocks, bragging rights, tournament seeding — never pay-to-win on anything competitive (a direct extension of PN-GOV-001 §3.5). Per the Constitution, Party Points must be server-authoritative from the moment they exist; a client-computed point total has no trust value once it represents something a player can show off or compete over (PN-GOV-010 RISK-006).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial Platform Knowledge document adopted under Directive 003. |
