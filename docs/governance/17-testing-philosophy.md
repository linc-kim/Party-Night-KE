| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-017 | Testing Philosophy | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** What gets tested, how, and to what standard — risk-based, not a blanket coverage mandate, because blanket percentage targets are easy to game and don't correlate with the bugs this project has actually shipped (missing routes, missing reducer cases, settings silently ignored — all things a coverage percentage wouldn't have caught, but targeted tests would).

**Related docs:** PN-GOV-011 (Definition of Done), PN-GOV-005 (Coding Standards), PN-GOV-006 (AI Collaboration Guide).

---

## 1. The Test Pyramid, Adapted for This Project

| Layer | Tooling (recommended) | What it covers | Requirement |
|---|---|---|---|
| Unit | Vitest | Reducers (`GameContext`), deck builders (`buildDeck`, `buildImpostorDeck`, etc.), scoring logic, `cardSequence`, pure utility functions | **Mandatory** for all new/touched logic in this category. This is the single highest-value layer for this codebase — the audit's most damaging bugs (missing reducer cases, label/key mismatches in settings) are exactly what unit tests on reducers and builders catch. |
| Component | Vitest + React Testing Library | Shared UI kit components once they exist (PN-GOV-013 `shared/ui/`), critical interactive flows (consent confirmation, player setup) | Mandatory for shared UI kit components and anything in the elevated-review category (PN-GOV-015 §2) — especially consent/age-gating components, given RISK-001. |
| Integration | Vitest + RTL, mocked routing | A full game's phase machine (deal → play → score → scoreboard) without a real browser | Recommended for any game with a non-trivial phase machine (Mafia, Impostor pattern) — not required for simple swipe-card games where the reducer tests already cover the logic. |
| End-to-end | Playwright | Critical user journeys: install flow, offline gameplay after first load, a full play-through of at least one game, the consent gate (once restored) | A small, deliberately curated smoke suite — not exhaustive per-game E2E coverage. Runs in CI (PN-GOV-018) before every deploy. |
| Manual | — | Real-device checks (motion controls, PWA install on actual Android/iOS hardware), visual QA | Always required for anything sensor-based (`useMotionControls`) or install-flow related — these don't simulate reliably in CI. |

## 2. Coverage Policy: Risk-Based, Not Percentage-Based

No blanket "X% coverage" target is set. Instead:

- **100% behavioral coverage, not necessarily 100% line coverage,** is required for: `GameContext` reducer (every action type has a test), every `buildDeck`-style function (every branch of category/difficulty/intensity filtering), consent/age-gating logic, and Party Points/scoring logic once it exists.
- **Best-effort, not mandatory,** for presentational JSX with no branching logic — a component that's purely `props → markup` with no conditionals doesn't need a dedicated test suite; it's covered indirectly by integration/E2E tests that exercise the screen.
- A percentage-based CI gate (e.g., "fail if coverage drops below N%") may be added later once the codebase's tested surface is large enough for the number to mean something — introducing one today, against an untested legacy codebase, would either block all work or be immediately disabled, both worse than not having it.

## 3. What "Testable" Requires of the Code

- Reducers and deck builders are pure functions — no hidden dependency on `Date.now()`, `Math.random()`, or module-level mutable state that can't be controlled in a test (existing shuffle functions using `Math.random()` directly are acceptable since shuffle order isn't asserted; anything where determinism matters for a test must accept an injectable RNG).
- Components that mix data-fetching/side-effects with rendering are harder to test — new code should separate "compute what to show" (testable) from "render it" (thin) where practical, without turning this into a rigid architectural mandate for every button.

## 4. CI Gating

Once configured (PN-GOV-018, Phase 0 per the audit roadmap): lint, typecheck (for migrated files), unit tests, and the E2E smoke suite all run on every PR before merge to `main` is allowed. A red build blocks merge — no "merge anyway, fix tests later" exception, because that exception is how the project ended up with broken `lint`/`typecheck` scripts in the first place.

## 5. Test Code Standards

Tests follow PN-GOV-005's naming/structure conventions. Test files live alongside the code they test (`Component.test.tsx` next to `Component.tsx`) for discoverability, not in a parallel mirrored `__tests__/` tree.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial philosophy adopted under Directive 002. |
