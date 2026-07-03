| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-KB-007 | Technical Philosophy | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The reasoning behind Party Night's technical commitments — why PWA, why offline-first, why server-authoritative multiplayer — at a depth the Constitution deliberately doesn't carry.

**Related docs:** PN-GOV-001 §3 (the enforceable rules this document explains — see the authority note in PN-KB-003), PN-GOV-004 (Engineering Standards), PN-GOV-013 (Directory Structure).

---

## 1. Why PWA, Not Native

The web-first mandate (PN-GOV-001 §3.1) trades a few real things away in exchange for several others:

**What's given up:** marginally better access to some device sensors, App Store discoverability and the trust signal a store listing gives less tech-savvy users, and some platform-native interaction conventions.

**What's gained, and why it's worth the trade for this specific product:** a single codebase across every device in scope (phone, tablet, desktop, any OS) instead of maintaining parallel native codebases; zero app-store gatekeeping or review lag between finishing a feature and users having it; install-when-you-want instead of install-before-you-try, which matters enormously for a product whose entire value proposition is "try this right now, at this party, with zero friction" (PN-KB-001 §1) — a native app's install step is exactly the kind of friction the product exists to eliminate for its actual games.

**Why the sensor-access gap doesn't hold up as a blocker:** the existing tilt-controlled Heads Up mode (`useMotionControls`) already proves the gap is closeable on the web for this product's actual needs — it handles iOS permission flows, orientation-aware calibration, and sensor smoothing entirely in the browser. If a future game genuinely needs something the web truly cannot do, that becomes a specific, evaluated exception via ADR (PN-GOV-007) — not a reason to abandon the general policy.

## 2. Scalability Philosophy

Two independent axes of scale, and they are solved by different work at different times:

- **Content scale** — more games, more decks, more content packs. Solved by the modular-by-game architecture and single game registry (PN-GOV-013, PN-GOV-004 §1). This work is already underway.
- **Traffic/multiplayer scale** — concurrent online players, matchmaking load, room state. Solved only when online features are actually built, via the Technical Architecture Spec — not designed speculatively today. Building infrastructure for a scale of traffic that doesn't exist yet is the platform-level version of premature abstraction (PN-KB-003 §1), and is rejected for the same reason.

## 3. Architecture Philosophy

Modular by game, one source of truth per concept, abstractions extracted rather than speculated (PN-KB-003 §1). Restated here only to note the connecting thread: every one of these choices optimizes for a platform that has to keep growing for years, not for the cleanest possible version of today's ~16-game app. A "clean" architecture that can't absorb the next fifty games without a rewrite has failed at the thing that actually matters for a platform.

## 4. Maintainability Philosophy

Code that's easy to delete is worth more, long-term, than code that's clever (PN-KB-003 §1). This should specifically shape how the Game SDK and shared UI kit are built once they're extracted: as small, independently replaceable pieces, not a single framework a future game is forced to conform to entirely. A game module should be able to opt out of part of the SDK without a fight — the SDK serves the games, not the reverse.

## 5. Progressive Enhancement Philosophy

Feature-detect, never browser-sniff; degrade gracefully rather than break. The existing code already does this correctly in two places worth naming as the standard: the iOS motion-permission flow (`DeviceOrientationEvent.requestPermission` detection) and the install-prompt handling (`beforeinstallprompt` vs. the iOS manual-instructions fallback). This principle extends directly to future online features: a connection failure should degrade to "can't connect right now — here's offline mode" (PN-KB-003 §8), never a blank or broken screen.

## 6. Offline-First Philosophy

See PN-KB-003 §8 for the core reasoning. Two additional technical dimensions worth naming here: offline-first is a *performance* philosophy (a fully precached app is instant by construction, not by heroic optimization effort) and a *trust* philosophy (a host is never embarrassed by bad venue wifi because the app never depended on it). Every PWA caching decision (PN-GOV-018 §3) should be evaluated against whether it preserves "the app works exactly the same with the wifi off," not just against standard web-performance best practice.

## 7. Server-Authoritative Philosophy

See PN-KB-003 §9's Constitutional cross-reference. The deeper reasoning: Party Points, tournament results, and matchmaking outcomes only have value *because* they're trustworthy — the moment any of them can be manipulated client-side, they stop being worth anything to the players who care about them, and the systems built around them (rewards, cachet, community reputation per PN-KB-006 §5) collapse along with that trust. This is why the Constitution treats it as non-negotiable (PN-GOV-001 §3.5) rather than a performance optimization to be revisited later — it is a trust precondition, not an implementation detail.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial Technical Philosophy adopted under Directive 003. |
