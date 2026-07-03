| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-KB-009 | Future Vision | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Where Party Night is headed over a multi-year horizon, and the philosophies that should govern expansion decisions before they're made — internationalization, plugins, SDKs, AI, and live operations.

**Related docs:** PN-KB-001 §2 (Vision), PN-KB-005 (Platform Knowledge — the taxonomy this expansion builds on).

---

## 1. Five-Year Vision

Party Night is the default app opened at gatherings across East Africa, with a thriving Discord community co-creating content packs, a rotating seasonal event calendar that gives people a reason to reopen the app between parties, competitive tournaments carrying real cultural cachet, and a proven server-authoritative multiplayer platform that — after all of that growth — never once broke the offline promise it started with. The test of success at year five is not "how big did it get," it's "did a group with no internet and no account still get the exact same zero-friction experience they had on day one."

## 2. Platform Expansion — Horizontal Before Vertical

Expansion grows the catalog and the content pipeline (more games, more packs, more cultural depth) before it grows deep, complex systems (elaborate guild/clan structures, intricate progression trees, a general-purpose social platform). This ordering is deliberate: horizontal growth compounds the product's actual strength (breadth of games, cultural specificity) while vertical systems risk turning Party Night into "a different kind of app that happens to have party games in it" — the same drift already guarded against in PN-KB-002 §2. Vertical, complex systems are only pursued once a horizontal foundation has proven it can support them without diluting the core experience.

## 3. Internationalization Philosophy

The Kenya-first design is a **feature**, not a limitation to be corrected on the way to a bigger market. Expansion to new markets or cultures follows the same standard the Kenyan catalog was built to: deep, specific, locally-authored content (real slang, real cultural references, real local celebrities and landmarks) — never a literal-translation pass over the existing content, and never a "neutral" pan-regional pack designed to offend no one and delight no one. This is an explicit rejection of the most common internationalization mistake: diluting a distinctive product into blandness in the name of broader appeal. A future Nigerian or Ugandan content pack should feel as specific and authentic to that audience as the Kenyan catalog feels today — built with the same care, not built by removing what made the original specific.

## 4. Plugin Philosophy

Speculative and explicitly not designed yet. If Party Night ever supports third-party or community-authored content, the boundary should be **content-level first** (decks, word lists, cosmetic packs) — and only much later, if ever, **code-level** (custom game logic/mechanics). Code-level plugins introduce security and trust problems (arbitrary logic running inside a party's shared device, or inside a future server) disproportionate to what this project needs at any foreseeable stage, and are deliberately deferred rather than architected for prematurely (consistent with PN-KB-003 §1's rejection of speculative abstraction).

## 5. SDK Philosophy

The internal Game SDK (extracted per the Rule of Three, PN-GOV-004 §1.3) exists to serve Party Night's own games first. It is a distinct concept from any hypothetical future public or partner-facing SDK, and the two should never be conflated or designed as if they were the same problem — the internal SDK is allowed to make assumptions specific to Party Night's own codebase and conventions that a public SDK never could.

## 6. AI Philosophy

Where AI could plausibly appear in this product — dynamically generated prompts or categories, moderation assistance, expanding a content pack's variety — two standing principles apply:
- **AI-generated content is never presented as human-authored community content without disclosure.** If a future "endless 5 Second Rule categories" feature uses generation, it is labeled as such, not passed off as part of the curated deck.
- **AI is never the sole authority over safety-critical decisions.** Age-gating, consent flows, and anything touching RISK-001's territory remain governed by explicit, human-defined rules (PN-GOV-019 §1) — AI may assist moderation at scale once user-generated content exists, but never as the only check on safety-critical paths.

## 7. Live Operations Philosophy

Seasonal events and content drops exist to give the app a reason to be reopened outside of "someone happens to be throwing a party right now" — a legitimate and useful goal. The permanent constraint: live-ops cadence must never pressure the offline, no-account core experience into requiring connectivity to access previously-available content. A seasonal pack, once downloaded/earned, keeps working offline after the event ends — content is never retroactively broken or revoked because an event window closed. This is the live-ops-specific application of the offline-first commitment (PN-KB-003 §8), and it is the test any live-ops feature must pass before it ships.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial Future Vision document adopted under Directive 003. |
