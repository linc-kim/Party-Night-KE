| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-009 | Changelog | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The canonical, user/stakeholder-facing record of what shipped, following the [Keep a Changelog](https://keepachangelog.com) convention. This is distinct from the Decision Log (PN-GOV-008), which records *engineering* decisions regardless of whether they shipped anything visible.

**Related docs:** PN-GOV-013 (Versioning Strategy — defines what each version bump means), PN-GOV-011 (Definition of Done — updating this file is part of "done" for user-facing changes).

---

## How to Use This Changelog

- Format per entry: `## [version] - YYYY-MM-DD`, then subsections `Added` / `Changed` / `Fixed` / `Removed` / `Security` as applicable.
- Every entry that changes user-facing behavior updates this file **in the same session/PR** as the change — not batched later from memory.
- Pre-1.0.0 / pre-governance history is summarized once as a baseline (below), not reconstructed line-by-line from git archaeology that doesn't exist in a reliable form yet.
- Security fixes are called out under `Security` even when the underlying vulnerability isn't described in detail publicly.

## [Unreleased]

Nothing yet — this entry exists as the landing point for the next release under governance.

## [0.9.0-legacy] - 2026-06-22 (baseline, reconstructed from source review)

This entry summarizes the state of the project as received, prior to formal governance. It is reconstructed from `PARTY-NIGHT-ENGINEERING-AUDIT.md`, not from a commit history, since the project's prior git history (if any) predates this governance suite's records.

### Added
- 13 pass-the-phone party games: Charades, Reverse Charades, Unajua Heads Up, Kenya Quiz, General Quiz, Bible Trivia, Kenya at 50 (team mode), Mafia, Impostor, 5 Second Rule, Truth or Dare, Would You Rather, Never Have I Ever, Do or Drink, Dare or Dare, Naughty Naughty.
- Full offline-first PWA support: manifest, maskable/shortcut/splash icons, service worker with prompt-based update flow, Android + iOS install banners.
- ~500+ localized cards across `src/data/`, including Kenyan Sheng, food, landmarks, and cultural content.
- Light/dark theming (partial), player color system, confetti/scoreboard flows.

### Known Issues (carried forward as Risk Register / Tech Debt entries, not fixed in this baseline)
- 18+ consent gates (`ConsentGate.jsx`, `NaughtyConsent.jsx`) built but unreachable — see RISK-001.
- Settings toggles for sound/vibration/motion/safe-word reminder persisted but unused by gameplay.
- Game metadata declared in three separate places (`GAME_CONFIG`, Home `CATEGORIES`, `UnajuaHub` `MODES`).
- No automated tests, no working lint/typecheck scripts, no TypeScript.
- Unvetted `build` npm package present in `dependencies`.

## Version History (of this document)

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial changelog adopted under Directive 002, seeded with the reconstructed pre-governance baseline. |
