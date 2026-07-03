| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-004 | Engineering Standards | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The process-level and architectural rules every technical decision must satisfy — above syntax (PN-GOV-005 covers that), below product spec (future PRD/TAS cover that).

**Related docs:** PN-GOV-001 (Constitution), PN-GOV-005 (Coding Standards), PN-GOV-012 (Directory Structure), PN-GOV-016 (Testing Philosophy), PN-GOV-018 (Security Governance).

---

## 1. Architectural Principles

1. **Modular by game.** Each game is a self-contained module (logic, screens, data) that depends on shared infrastructure (SDK, UI kit, context) but never on another game's internals. See PN-GOV-012 for the target directory shape.
2. **One source of truth per concept.** Game registry, routes, and settings schemas are defined once and consumed everywhere else — this is a direct, permanent fix for the triplicated `GAME_CONFIG` / `CATEGORIES` / `MODES` problem documented in the audit. Any PR that adds a second place to declare "what games exist" is rejected in review regardless of how small it seems.
3. **Shared Game SDK — extracted, not designed upfront.** Do not build a speculative SDK interface before it's earned. Trigger: once a third game needs the same capability (state machine shape, timer pattern, hold-to-reveal card, scoring hook) that two existing games already implement separately, extract the shared abstraction from the *proven* implementations (ImpostorPlay is currently the reference quality bar) rather than designing from a blank page. This is the Rule of Three, and it is deliberate governance, not a shortcut — see PN-GOV-001 §8.
4. **Server-authoritative multiplayer, when multiplayer exists.** Any game state that determines a win, a score, or a Party Points award must be computed and validated server-side once a server exists. Client state for those values is always provisional/display-only in that future world. This does not block offline single-device play, which has no server and remains fully client-authoritative by design.
5. **Progressive enhancement.** The app must be usable (not necessarily beautiful) on the lowest common denominator (older Android Chrome, small screens, spotty connections) and get better on capable devices — not the reverse. Feature-detect (`DeviceOrientationEvent.requestPermission` pattern already used for tilt controls) rather than browser-sniff.
6. **Responsive across the full device matrix.** Phone, tablet, and desktop breakpoints are a requirement for every new screen, not an enhancement. The current `maxWidth: 480px` phone-column layout is accepted debt (logged in PN-GOV-015) for existing screens, not a pattern to repeat in new ones.

## 2. Specification-Effort Tiering

Not every change needs the same ceremony. This tiering exists to keep governance from becoming a bottleneck (see PN-GOV-001 §8) while still guaranteeing traceability for anything that matters.

| Tier | Examples | Required before code |
|---|---|---|
| **1 — Local & reversible** | Copy tweaks, styling adjustments within a screen, bug fixes with an obvious single fix, adding a card to an existing deck | Nothing beyond the normal Definition of Done (PN-GOV-011). Optionally a Decision Log line if the fix wasn't obvious. |
| **2 — Module-level** | New game screen, new shared hook, changing a data shape consumed by 2+ files, dependency addition | A Decision Log entry (PN-GOV-008) at minimum; an ADR (PN-GOV-007) if it sets a pattern future modules will follow. |
| **3 — Cross-cutting / platform-shaping** | New game registry shape, multiplayer protocol, auth, Party Points ledger design, anything touching security/consent/payments, Constitutional amendments | A full ADR, Project Owner sign-off before implementation begins (see PN-GOV-014, Review & Approval Workflow). |

If unsure which tier applies, default up one tier — the cost of an unnecessary Decision Log entry is minutes; the cost of an undocumented Tier-3 decision is the kind of bug this governance suite exists to prevent.

## 3. Non-Functional Baselines

These are the minimum bar for anything shipped, not aspirational targets.

| Area | Baseline |
|---|---|
| Performance | Lighthouse Performance ≥ 90 mobile; initial JS payload budget ≤ 250 KB gzipped per route after code-splitting (current single bundle is ~498 KB and is tracked as debt, PN-GOV-015) |
| Accessibility | WCAG 2.1 AA. Every interactive element has an accessible name. Color is never the sole signal for game intensity/state. |
| Responsiveness | Functional and legible at 320px width through 1920px+ desktop, in both portrait and landscape where relevant to the game |
| Offline | Every core gameplay loop must work with no network connection after first install, permanently — this is the founding promise and is Tier 3 to change |
| Security | See PN-GOV-018 in full; baseline here is: no unvetted dependencies (§4), no secrets in client code, consent gates functionally reachable at all times |
| Browser support | Latest 2 versions of Chrome, Safari, Firefox, Edge (mobile + desktop); iOS Safari 14+ |

## 4. Dependency Policy

This exists because the audit found an unvetted `build` package sitting in `package.json` `dependencies` for no discoverable reason — exactly the failure mode this policy prevents.

Before adding any new dependency:
1. Confirm it's actually needed — can this be done with what's already installed, or in ~30 lines of owned code?
2. Check: maintenance activity (commits/releases in the last 12 months), download counts, open security advisories, license compatibility (MIT/Apache/BSD preferred; anything copyleft requires a Tier 2 Decision Log entry explaining why).
3. Record the addition and rationale — Tier 1 if it's a well-known, widely-used library (e.g., a testing framework named in PN-GOV-016); Tier 2 otherwise.
4. Run `npm audit` (or equivalent) before and after; new dependencies introducing known vulnerabilities are rejected.
5. Periodically (quarterly, or triggered by a CI advisory) audit `package.json` for packages nobody remembers adding — this is how `build` should have been caught earlier.

## 5. Environment Strategy

| Environment | Purpose | Notes |
|---|---|---|
| Local | Development | `npm run dev`, SW disabled by default per current `vite.config.js` |
| Preview | Per-branch/PR preview | Vercel preview deployments; see PN-GOV-017 |
| Production | Live app | `partynight.app` (per index.html OG tags) |

Future backend environments (staging API, production API) are defined when PN-GOV-017 (Deployment Governance) is revised for the platform phase — not created speculatively now.

## 6. Feature Flags

Not currently in use. When multiplayer/platform work begins, feature flags become mandatory for anything that changes core gameplay behavior, so rollout can be staged and rolled back without a deploy. This is noted here as a forward requirement, not retrofitted onto the current offline app.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial standard adopted under Directive 002. |
