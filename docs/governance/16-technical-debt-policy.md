| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-016 | Technical Debt Policy | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** When debt is acceptable, how it's logged, and how it gets paid down — so debt is a tracked, deliberate tool rather than an invisible liability discovered by accident (as most of the audit's findings were).

**Related docs:** PN-GOV-010 (Risk Register — debt with safety/security implications is dual-logged there), PN-GOV-006 §6 (AI Collaboration Guide's logging rule), PN-GOV-011 (Definition of Done).

---

## 1. Debt vs. Bug vs. Risk

- **Bug** — code that doesn't do what it's supposed to do, right now. Fixed as a bug, not managed as debt.
- **Technical debt** — code that works but was built with a known shortcut, and will cost more to change later than it would to build correctly now. Deliberately taken on, or discovered after the fact.
- **Risk** (PN-GOV-010) — potential for future harm/failure, not necessarily tied to a specific piece of suboptimal code (e.g., "no confirmed git history" is a risk, not debt).

Some items are both — e.g., the triplicated game registry is both debt (should be consolidated) and a contributor to RISK-004 (recurrence of the missing-route bug class). Dual-log when that's true.

## 2. When Deliberate Debt Is Allowed

Taking on debt on purpose is legitimate when:
- A Tier 3 decision is still pending and blocking the "correct" approach, but user-facing progress shouldn't wait (e.g., building a game screen with inline styles before the shared UI kit exists, per the Rule of Three in PN-GOV-004 §1.3).
- The full correct solution is disproportionate to the current stage (e.g., not migrating an untouched file to TypeScript just because one function in it changed — PN-GOV-005 §1).

It is **not** legitimate to take on debt merely to move faster on a Tier 2+ decision without logging it — that's the prohibited "skip documentation" behavior in PN-GOV-006 §9.

## 3. Required Documentation

Every debt item — deliberate or discovered — gets a register entry (§5) in the same session it's introduced or found (PN-GOV-006 §6). A bare `// TODO` comment in code is not sufficient by itself; it should point to the register entry ID (`// See DEBT-003`) so the two stay linked.

## 4. Paydown Cadence

- No formal "20% of every sprint" allocation is mandated at this project's current size — that kind of ceremony is premature (PN-GOV-001 §8).
- Practical rule: **any file receiving substantial rework for an unrelated reason pays down its logged debt as part of that work**, if reasonably scoped — this is how the audit's recommended incremental migration actually happens, without a dedicated "debt sprint."
- Debt tied to an **Open** Risk Register entry (§1) is prioritized ahead of debt with no safety/security implication.

## 5. Register

| ID | Description | Category | Introduced/Discovered | Owner | Linked Risk | Status |
|---|---|---|---|---|---|---|
| DEBT-001 | Game metadata declared in 3 places (`GAME_CONFIG`, Home `CATEGORIES`, `UnajuaHub` `MODES`) instead of one registry. | Architecture | Discovered (audit, 2026-07-03) | Project Owner | RISK-004 | Open |
| DEBT-002 | Four independently hand-rolled Button implementations (`MafiaPlay.Btn`, `ImpostorPlay.PrimaryBtn`, `CharadesHeadsUp.primaryBtn()`, `Kenya50Play.btn()`) instead of a shared UI kit. | UI consistency | Discovered (audit) | Project Owner | — | Open |
| DEBT-003 | Inline style objects throughout, instead of a design-token-driven styling approach. | Styling | Discovered (audit) | Project Owner | — | Open (target approach TBD via ADR per PN-GOV-005 §6) |
| DEBT-004 | Charades/Heads-Up ignores its own `timer`/`rounds` settings (hardcoded 60s, 1 round/player). | Feature correctness | Discovered (audit) | Project Owner | — | Open |
| DEBT-005 | `FiveSecondPlay` maintains a duplicate local score object alongside `GameContext.addScore` — two sources of truth for the same number. | Architecture | Discovered (audit) | Project Owner | — | Open |
| DEBT-006 | `KenyaTrivia.jsx` and `QuizPlay.jsx` are ~90% duplicated logic; should merge (KenyaTrivia = QuizPlay with a deck prop). | Duplication | Discovered (audit) | Project Owner | — | Open |
| DEBT-007 | `Gameplay.jsx` and `NaughtyDoDo.jsx` independently implement near-identical swipe-card mechanics. | Duplication | Discovered (audit) | Project Owner | — | Open |
| DEBT-008 | Zero automated tests; `lint`/`typecheck` scripts reference unconfigured tooling. | Quality infra | Discovered (audit) | Project Owner | RISK-003 | Open |
| DEBT-009 | `LudoPlay.jsx` (~20 KB) is fully unrouted dead code. | Dead code | Discovered (audit) | Project Owner | — | Open (decision needed: finish or remove — audit Phase 5 Q2) |
| DEBT-010 | Single ~498 KB JS bundle; `manualChunks` config produces an empty react chunk. | Performance | Discovered (audit) | Project Owner | RISK-008 | Open |
| DEBT-011 | Fonts loaded from Google Fonts CDN via both `<link>` and a CSS `@import` (redundant, and breaks true first-visit offline). | Performance/offline | Discovered (audit) | Project Owner | — | Open |
| DEBT-012 | Light theme is incompletely implemented — many components hardcode dark-only colors. | UI consistency | Discovered (audit) | Project Owner | — | Open (decision needed: finish or cut — audit Phase 5 Q4) |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial policy adopted under Directive 002, register seeded with 12 items from the completed engineering audit. |
