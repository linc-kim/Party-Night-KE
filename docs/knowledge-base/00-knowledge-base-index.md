| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-KB-000 | Knowledge Base Index | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The entry point to the Party Night Knowledge Base — what it is, how it relates to the governance suite, and how each document will feed the specifications that come next.

**Related docs:** PN-GOV-002 (Master Project Index — the top-level map this section is registered under), PN-GOV-001 (Constitution), ADR-0002 (establishes this category).

---

## 1. What the Knowledge Base Is

The Knowledge Base (`docs/knowledge-base/`, IDs `PN-KB-NNN`) is Party Night's permanent encyclopedia — mission, vision, philosophy, principles, player understanding, platform knowledge, community direction, technical philosophy, design philosophy, and long-term intent. It is written to still be true and useful years from now, regardless of which specific features exist at any given time.

It is explicitly **not** a specification library. It does not define requirements, APIs, schemas, or implementation details — that is the job of the Product Requirements Document (PRD), Game Design Specification (GDS), Technical Architecture Specification (TAS), and any future specs, none of which exist yet (PN-GOV-002 §5).

## 2. Documents in This Suite

| Doc ID | Title | Covers |
|---|---|---|
| PN-KB-001 | Vision | Mission, vision, long-term goals, success definition, core values |
| PN-KB-002 | Product Philosophy | What Party Night is / is not, why it exists, how it should feel, identity |
| PN-KB-003 | Core Principles | Permanent engineering, product, UX, multiplayer, accessibility, security, performance, offline/online principles |
| PN-KB-004 | Player Understanding | Target audiences, personas, use cases, session types |
| PN-KB-005 | Platform Knowledge | Feature/game inventory, mechanics taxonomy, content packs, rewards, tournaments, Party Points |
| PN-KB-006 | Community & Social Systems | Discord, community governance, moderation, social features, reputation |
| PN-KB-007 | Technical Philosophy | Why PWA, scalability, architecture, maintainability, progressive enhancement, offline-first, server-authoritative |
| PN-KB-008 | UX & Design Philosophy | Responsiveness, animation, interaction, accessibility, audio, visual identity, micro-interactions |
| PN-KB-009 | Future Vision | Five-year vision, expansion, internationalization, plugins, SDK, AI, live operations |

## 3. Relationship to the Governance Suite

This is stated explicitly because two documents both touching "why offline-first" or "why PWA" could otherwise look like a second source of truth — which PN-GOV-004 §1.2 treats as a defect.

**The Constitution (PN-GOV-001) is authoritative for the *rule*.** It states what is non-negotiable, in enforceable, compact form, and defines the amendment process for changing it.

**The Knowledge Base is authoritative for the *reasoning*.** It carries the depth, trade-offs, and rejected alternatives behind those rules — the "why" a compact Constitutional tenet doesn't have room for — plus a large body of philosophy (player personas, mechanics taxonomy, community direction) that isn't Constitutional material at all because it isn't a compliance rule, it's product understanding.

Where the two overlap (offline-first, server-authoritative multiplayer, web-first PWA), the Knowledge Base document explicitly cross-references the Constitutional tenet and does not restate it as an independent rule. If a future reader ever finds the two appearing to diverge, the Constitution governs the rule and the divergence itself is logged as a Decision Log entry (PN-GOV-006 §3) — it should never be silently resolved by picking whichever document is more convenient in the moment.

**Amendment weight differs by section, not by document.** Most Knowledge Base content amends at the same weight as any other Knowledge Base document (Tier 2, per PN-GOV-004 §2 — it's an evolving encyclopedia, not a compliance rulebook). A small number of identity-defining sections — PN-KB-001's Mission and Core Values, PN-KB-002's "What Party Night Is Not" — are flagged in their own documents as requiring Project Owner sign-off equivalent to a Constitutional amendment, because changing what the product fundamentally *is* carries the same weight as changing a non-negotiable tenet, even though it lives in a differently-titled document.

## 4. Traceability to Future Specifications

This is the map requested for the transition into Phase 1 of the roadmap. Three specs are already named in governance (PN-GOV-002 §5: PRD, Game Design Specification, Technical Architecture Specification); a fourth — a Game Economy Spec (GES), covering Party Points, rewards, and tournament economy design — is anticipated given the depth of PN-KB-005 §6–8, but its name and exact scope are not yet formally defined and should be confirmed, not assumed, when Phase 1 begins.

| Knowledge Base doc | Primarily informs |
|---|---|
| PN-KB-001 Vision | PRD (mission, success criteria) — foundational context for every future spec |
| PN-KB-002 Product Philosophy | PRD (scope boundaries, what's explicitly out of scope), GDS (product feel and identity) |
| PN-KB-003 Core Principles | All specs; TAS specifically inherits the engineering/security/performance/offline/online principles |
| PN-KB-004 Player Understanding | PRD (personas and use cases become requirements) |
| PN-KB-005 Platform Knowledge | GDS primarily (game catalog, mechanics taxonomy, content pack structure); PRD for feature scope; the anticipated GES for Party Points/rewards/tournament economy |
| PN-KB-006 Community & Social Systems | PRD (community requirements); a possible future Community & Moderation Spec (not yet named or authorized) |
| PN-KB-007 Technical Philosophy | TAS (architecture, scalability, offline/online split, server-authoritative design) |
| PN-KB-008 UX & Design Philosophy | GDS (per-game interaction and animation requirements); a possible future Design System Spec (not yet named or authorized) |
| PN-KB-009 Future Vision | PRD (roadmap section); directional input to all specs |

Two "possible future specs" are noted above (Community & Moderation Spec, Design System Spec) because the Knowledge Base content clearly implies their eventual need — they are flagged here for honesty about where this is heading, not designed, named formally, or authorized by this document. That decision belongs to the Project Owner when Phase 1 planning actually reaches them.

## 5. How to Use This Suite Going Forward

Per PN-GOV-006 §1 (AI Collaboration Guide, amended to include this suite — see PN-GOV-006 v1.1.0), any session beginning spec, architecture, or design work on Party Night reads the relevant Knowledge Base documents *after* the Constitution and *before* drafting the corresponding spec. A PRD section on target audiences that contradicts PN-KB-004 without acknowledging and justifying the change is a defect in the PRD, not a reason to quietly update this document to match.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial index adopted under Directive 003, cataloging all 9 Knowledge Base documents and their relationship to governance and future specs. |
