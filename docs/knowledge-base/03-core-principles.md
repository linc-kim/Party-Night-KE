| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-KB-003 | Core Principles | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The permanent principles — engineering, product, UX, multiplayer, accessibility, security, performance, offline, online — meant to still be true years from now, regardless of what specific features exist at the time.

**Related docs:** PN-GOV-001 (Constitution — the *enforceable* version of several principles here), PN-GOV-004 (Engineering Standards), PN-GOV-019 (Security Governance).

**A note on this document's relationship to the Constitution:** Several principles below (offline-first, server-authoritative multiplayer, web-first) are already stated as binding rules in PN-GOV-001 §3. This document does not restate those rules as a second source of truth — it exists to carry the *reasoning* behind them, at a depth the Constitution deliberately doesn't. Where the two might seem to diverge, the Constitution is authoritative for the rule; this document is authoritative for the "why." See PN-KB-000 §3 for the full authority explanation.

---

## 1. Engineering Principles

**One source of truth per concept, permanently.**
*Why this must never lapse:* Party Night's entire growth model is "add more games, more content, more modes." Every duplicated concept (a second place that declares what games exist, a second copy of a shuffle function, a second score counter) doesn't just create one instance of technical debt — it multiplies the cost of every future change by however many copies exist. This is debt that grows *faster* than the product does, which is the one kind of debt a growing platform cannot absorb indefinitely. (Enforced by PN-GOV-004 §1.2; the specific, real instance of this failure already occurred in this project's history — a missing route caused by a triplicated game registry — see PN-GOV-010 RISK-004.)

**Extraction over speculation.**
*Why:* Abstractions designed before real usage exists are usually wrong in ways that aren't visible until it's expensive to fix. The Rule of Three (build shared abstractions from at least two-to-three proven implementations, never from zero) is a permanent engineering discipline for this project, not a one-time decision about the Game SDK. (PN-GOV-004 §1.3, PN-GOV-001 §3.8.)

**Code that's easy to delete beats code that's clever.**
*Why:* A platform meant to run for years will need to remove and replace far more code than any single session can predict. Small, composable, boring pieces can be safely cut when they're wrong. A clever, tightly-coupled "framework" cannot — it has to be worked around forever, which is exactly how legacy codebases calcify.

## 2. Product Principles

**A feature that adds friction between "opening the app" and "playing" is rejected by default, not accepted by default.**
The burden of proof is on the feature, not on simplicity. (See PN-KB-001 §4.)

**Structural health is a product metric.**
"Can we add a new game without touching three other files" is tracked with the same seriousness as growth metrics — a platform that can't extend itself cleanly will eventually stop being able to grow at all, regardless of demand. (PN-KB-001 §3.)

## 3. UX Principles

**No player should ever need to read instructions to start playing.**
The existing flow (Splash → Home → tap a game → add players → play) already embodies this and is the permanent bar every new game or mode is held to.

**Design for the actual physical conditions of use.**
Dim rooms, phones passed hand-to-hand, one-handed operation, mild intoxication — not hypothetical edge cases but the literal typical case for this product (PN-KB-002 §6). Accessibility and touch-target requirements in PN-GOV-004 §3 exist because of this, not despite it being "just" a party app.

## 4. Multiplayer Principles (Forward-Looking)

**Local pass-the-phone play and online play are two first-class modes — neither is a degraded version of the other.**
*Why this is stated explicitly:* the common industry trap is designing online-first and retrofitting a worse "offline mode" afterward. Party Night's actual history runs the opposite direction — it was built local-first, and has to resist the inverse trap once online exists: letting online multiplayer's design assumptions (persistent identity, lobbies, always-connected state) leak backward and degrade what made local play good in the first place.

**Online play should borrow local play's social intimacy, not replace it with generic lobby UX.**
Turn-taking, private information reveals (hold-to-reveal cards), and pass-the-phone-style pacing are proven UX patterns from the local games (Mafia, Impostor). Online versions of similar mechanics should adapt these patterns, not default to a generic "everyone sees a shared screen and clicks buttons" multiplayer template that loses what made the local experience distinctive.

## 5. Accessibility Principles

**Accessibility is not compliance — it's what keeps a party game from breaking down mid-round.**
Concretely: a charades word must be legible from three feet away by someone standing across a dim room; whose-turn-it-is must be conveyed by more than color alone, because someone in the group may not perceive color reliably and the game still has to work for them without anyone noticing a workaround was needed. (Baseline enforced in PN-GOV-004 §3; this section is the reasoning, applied specifically to what a party game actually demands.)

## 6. Security Principles

**An unreachable safety feature is worse than no safety feature, because it creates false confidence.**
This is the single most consequential lesson in this project's own history: a fully-built consent and age-gating flow existed in the codebase with no route pointing to it. The team believed the feature existed; it did not, functionally. The permanent principle: a safety feature's completeness is measured by whether it is *reachable and exercised in the live product*, never by whether it was once built. (PN-GOV-019 §1, PN-GOV-010 RISK-001.)

## 7. Performance Principles

**Performance is felt as trust, not just measured as speed.**
A slow load with a room full of people waiting isn't an engineering metric falling short of a target — it's a broken party, and the host who chose this app is the one who feels embarrassed. This reframing (from "milliseconds" to "social cost") is why performance carries the weight it does in PN-GOV-004 §3, and why it is listed here as a permanent product principle, not only a technical one.

## 8. Offline Philosophy

**Offline is not a fallback for when the network fails — it is the primary designed experience.**
The product is never described internally as having an "offline mode," because that phrasing implies the real, default mode is online. It is the reverse: online is the enhancement layered on top of a product that already works completely without it. This is also, not incidentally, a performance philosophy (everything precached means instant loads) and a trust philosophy (a host is never embarrassed by bad venue wifi, because the app never depended on it in the first place). (PN-GOV-001 §3.2.)

## 9. Online Philosophy

**Online multiplayer's job is to let Party Night happen when a group physically cannot be in the same room — not to become the "better" way to play when they can.**
A future online mode succeeding is measured by whether it lets separated friends have a good time together, not by whether it draws players away from playing in person. If online engagement metrics ever look healthy specifically *because* they're cannibalizing in-person play among people who could have been in the same room, that is treated as a warning sign, not a win — it would mean the product had drifted from its Mission (PN-KB-001 §1).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial Core Principles adopted under Directive 003. |
