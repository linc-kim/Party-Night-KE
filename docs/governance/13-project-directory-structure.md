| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-013 | Project Directory Structure | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The canonical, target shape of the repository — where documentation lives (already in effect), and where code lives (the migration target, reached incrementally per PN-GOV-005 §1's approach, not a big-bang restructure).

**Related docs:** PN-GOV-003 (Documentation Standards — docs/ tree), PN-GOV-004 §1 (modular-by-game principle this structure implements), PN-GOV-005 (Coding Standards).

---

## 1. Current State (as audited, 2026-07-03)

```
PARTY NIGHT/
├── src/
│   ├── pages/       ← 19 files: every game screen + shared flow screens, flat, no sub-grouping
│   ├── data/         ← 13 card-deck modules, flat
│   ├── context/       ← GameContext, ThemeContext
│   ├── hooks/          ← 3 shared hooks
│   ├── components/      ← 1 file (InstallBanner)
│   └── utils/             ← 1 file (cardSequence)
```
Flat and functional for ~19 screens; it will not scale cleanly to dozens of games plus multiplayer modules. This document defines where it moves to.

## 2. Target Structure

```
Party Night KE/
├── docs/                          ← governance (PN-GOV-003), specs, ADRs — already in effect
├── src/
│   ├── app/                       ← routing shell, top-level providers, error boundary
│   │   ├── App.tsx
│   │   ├── routes.tsx             ← the single route table — no game declares its own route elsewhere
│   │   └── ErrorBoundary.tsx
│   ├── shared/                    ← the "one source of truth" layer (PN-GOV-004 §1.2)
│   │   ├── sdk/                   ← Game SDK — extracted per Rule of Three (PN-GOV-004 §1.3), empty/minimal until earned
│   │   ├── ui/                    ← shared UI kit: Button, Screen, SettingRow, TimerArc, PlayerAvatarStrip, etc.
│   │   ├── hooks/                 ← useFeedback, useMotionControls, useInfiniteCards, cardSequence — promoted as-is, they're already good
│   │   ├── context/                ← GameContext, ThemeContext
│   │   ├── theme/                   ← design tokens (currently in index.css) — token source of truth
│   │   └── registry/                 ← THE single game registry: id, name, icon, accent, players, intensity, route chain, settings schema, deck builder reference
│   ├── games/                     ← one folder per game, self-contained
│   │   ├── impostor/
│   │   │   ├── ImpostorPlay.tsx
│   │   │   ├── data.ts              (or references shared/data if content is reused across games)
│   │   │   └── impostor.test.ts
│   │   ├── mafia/
│   │   ├── truth-or-dare/           ← Gameplay.jsx generalizes into this + wyr/nhie/do-drink/dare-dare as config, not copy-paste
│   │   └── ... one per game
│   ├── data/                       ← card content that is genuinely shared/standalone, not tied to one game's folder
│   └── main.tsx
├── public/                         ← unchanged; already well-organized (icons/, splash/, screenshots/)
├── scripts/                        ← unchanged (convert-icons.js)
└── package.json
```

## 3. Rules This Structure Enforces

1. **A game folder never imports another game folder.** Shared needs go through `shared/`. This is checked in review (PN-GOV-014), and once tooling allows, via an ESLint import-boundary rule (PN-GOV-005 §10).
2. **`shared/registry/` is the only place game metadata is declared.** This directly retires `GAME_CONFIG` (PlayerSetup.jsx), `CATEGORIES` (Home.jsx), and `MODES` (UnajuaHub.jsx) as separate declarations — they become consumers of the registry, not independent sources.
3. **`shared/sdk/` starts empty or near-empty.** It is populated only when the Rule of Three (PN-GOV-004 §1.3) is actually triggered — this directory existing in the target structure is not permission to build it speculatively.
4. **Route declarations live only in `app/routes.tsx`**, generated from or validated against `shared/registry/`, so a route can never be silently missing the way `PLAY_ROUTES['impostor']` was in the audited codebase.

## 4. Migration Path

This is **not** a Phase 0 task. Per PN-GOV-005 §1 and the audit's roadmap, the migration happens incrementally:
1. New games are built directly into the target `games/<id>/` shape.
2. Existing games move into `games/<id>/` when they receive substantial rework (not moved wholesale just to match this document — that's churn without review value, explicitly discouraged).
3. `shared/registry/` is created and populated in Phase 1 of the roadmap (per the audit) as a dedicated Tier 2 piece of work — every existing game is migrated to consume it in that same effort, since a half-migrated registry (some games using it, some not) reintroduces the exact bug class it's meant to fix.

## 5. Naming Within `games/<id>/`

Matches PN-GOV-005 §3 conventions. Each game folder's `id` matches its entry in `shared/registry/` exactly — this is the join key between the folder structure and the registry, and must never drift (e.g., folder `truth-or-dare/` but registry id `truth-dare` is a defect, not a style nit).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial target structure adopted under Directive 002. |
