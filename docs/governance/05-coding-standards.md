| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-005 | Coding Standards | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Concrete, file-level rules for how code is written in Party Night. Where PN-GOV-004 says *what* architecture to build, this says *how* to write it.

**Related docs:** PN-GOV-004 (Engineering Standards), PN-GOV-012 (Directory Structure), PN-GOV-016 (Testing Philosophy).

---

## 1. Language

- **TypeScript is the target language for all new code**, in strict mode (`"strict": true`).
- **Migration is incremental, not big-bang.** The existing codebase is 100% untyped JSX with zero test coverage — mandating a full rewrite before any feature work would stall the project for weeks and contradicts PN-GOV-001 §8's stance against disproportionate process. The rule: any file created new is `.ts`/`.tsx`; any file substantially rewritten (not just touched) is migrated to TypeScript as part of that work; files receiving only small patches may stay `.jsx` until their next substantial rewrite.
- Data files (`src/data/*.js`) are the recommended first migration target — they're pure data + small builder functions, low risk, high value for catching the label/key mismatches the audit found (e.g., `'Medium 🟡'` vs `'medium'`).

## 2. Formatting & Linting

- ESLint + Prettier are **required to actually be configured and passing** — the audit found `npm run lint` and `npm run typecheck` referenced tools that don't exist in the project. This is fixed in Phase 0 of the roadmap and is a blocking requirement before any other coding standard in this document is enforceable in CI.
- Prettier config: 2-space indent, single quotes, no semicolons (matches the codebase's existing dominant style — do not introduce a second style).
- ESLint: `eslint:recommended` + `plugin:react-hooks/recommended` at minimum, extended with `@typescript-eslint` as TS migration proceeds. `no-unused-vars`, `react-hooks/exhaustive-deps` are errors, not warnings.
- No commit lands with new lint errors. Existing lint debt is tracked in PN-GOV-015, not fixed opportunistically in unrelated PRs (churn without review value).

## 3. Naming Conventions

| Kind | Convention | Example |
|---|---|---|
| Component files | PascalCase | `GameCard.tsx` |
| Hook files | camelCase, `use` prefix | `useFeedback.ts` |
| Utility/data files | kebab-case | `cards-truth-dare.ts` |
| Component names | PascalCase, matches filename | `function GameCard()` |
| Constants (module-level, immutable) | SCREAMING_SNAKE_CASE | `const GAME_CONFIG` |
| Event handlers | `handleX` for owned logic, `onX` for props | `handleStart`, `onNext` |
| Booleans | `is`/`has`/`can`/`should` prefix | `isPenalty`, `canContinue` |

## 4. Component Structure

- One default-exported component per file; helper sub-components used only within that file may live in the same file but must be named, not anonymous, and kept small (see §7 file-size guidance).
- Props are destructured in the function signature, typed via an explicit `Props` interface once TypeScript applies to the file.
- No component reaches into another component's internal state — communication is via props, context, or the shared reducer, never DOM queries or refs across component boundaries.

## 5. State Management Rules

This directly targets the audit's finding of inconsistent GameContext adoption and duplicated score state (e.g., FiveSecondPlay keeping a parallel score object alongside `addScore`).

1. **Session-level state** (players, active game, global settings) lives in `GameContext`. There is exactly one source of truth for "what is the score" — a game must not maintain a second, parallel copy of data already owned by context.
2. **Game-local state** (current phase, timers, in-round UI state) is local `useState`/`useReducer` inside that game's component tree — it does not need to live in GameContext, and stuffing it there is not "more correct," it's the wrong boundary.
3. Deduction/phase-driven games (Mafia, Impostor) may run their own internal phase-machine reducer — this is accepted and, per the audit, is the *better* pattern (it's what a future server-authoritative game loop will need). The boundary rule is: whatever state the phase machine owns, it owns *fully* — no shadow copies elsewhere.
4. Every reducer action type declared must have a corresponding `case` — the audit found `GIVE_CONSENT` and `NEXT_PLAYER` declared and dispatched with no reducer case. This is treated as a compile error once TypeScript discriminated unions are in place for actions; until then it's a mandatory code-review check item (PN-GOV-014).

## 6. Styling

- **Current state:** inline style objects everywhere, four independently hand-rolled Button implementations, CSS variables in `index.css` used inconsistently.
- **Target:** a design-token-driven approach — CSS variables (already partially in place via `ThemeContext`) consumed through a small shared UI kit (`Button`, `Screen`, `SettingRow`, `TimerArc`, `PlayerAvatarStrip`, etc.) rather than re-implemented inline per screen. This is a Tier 2 decision; the specific mechanism (CSS Modules vs. a lightweight styled-components-free token system) is decided via ADR before the UI kit extraction begins, not decreed here.
- Until the UI kit exists, new screens should at minimum reuse `var(--*)` tokens from `index.css` rather than hardcoding hex values — this is enforceable today with zero migration cost.
- No component hardcodes colors that already have a token (`#ff2d6b` instead of `var(--neon-pink)`) — flagged in review.

## 7. File Size & Complexity

- A component file exceeding ~400 lines is a signal to extract sub-components or hooks — not a hard block, but must be justified in the PR description if exceeded (several existing game screens are 600–800+ lines; new code should not repeat this without reason).
- Functions with cyclomatic complexity that makes them hard to unit-test (deeply nested conditionals, 5+ branches) should be decomposed — this is enforced pragmatically via PN-GOV-016's testability requirement, not a linter metric.

## 8. Comments

- Default to no comments. Code should be self-explanatory through naming.
- A comment is justified only when it explains a non-obvious **why**: a hidden constraint, an ordering requirement (the `SET_GAME`-before-`setSettings` example already correctly commented in `GameSettings.jsx` is the model to follow), a workaround for a specific platform bug, or a safety-critical invariant (e.g., why consent must be checked before a route renders).
- Never comment **what** the code does when the code already says so.
- No commented-out code committed — delete it; git history is the archive (see PN-GOV-011 §"no dead code").

## 9. Error Handling

- Every top-level route tree is wrapped in a React Error Boundary — the audit found none exist today, meaning any render error white-screens the entire app. This is a Phase 0 requirement, not deferred.
- Storage access (`localStorage`/`sessionStorage`) is always try/catch-wrapped — the existing codebase already does this consistently; keep doing it.
- User-facing errors (deck empty, invalid settings combination) get a real UI state (QuizPlay's "No questions found" screen is the model), never a silent `return null` or an uncaught exception.

## 10. Import & Module Boundaries

- A game module may import from `shared/` (SDK, UI kit, hooks, context) but never from another game's folder. If two games need the same logic, that logic belongs in `shared/`, not copy-pasted (see PN-GOV-012).
- Barrel files (`index.ts` re-exports) are used at the `shared/` and `games/` top levels only — not nested arbitrarily, to avoid circular-import risk.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial standard adopted under Directive 002. |
