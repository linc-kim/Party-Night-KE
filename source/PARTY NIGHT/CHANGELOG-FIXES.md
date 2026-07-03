# Party Night v4 — Fix Changelog

This package contains the fixed **source code** for Party Night. Run `npm install && npm run build` to produce a fresh `deploy`-style static bundle (the previous deploy zip was a build of the broken source, so it needs to be rebuilt from this fixed source — `npm install` requires network access that wasn't available in the environment this fix was produced in, so the build itself could not be re-run here, but every changed file was verified with a real JS/JSX parser (esbuild) and a full bundle-resolution pass across the entire app).

## Latest round of fixes — the big one

### 12. Chosen settings never reached gameplay, in EVERY game (`src/pages/GameSettings.jsx`, `src/context/GameContext.jsx`)
This was the root cause behind "5 Second Rule's time extend doesn't extend the time in gameplay" — and it affected every other game's settings too, not just that one.

`handleStart()` called `setSettings(cfg)` **then** `setGame(gameId, game?.name)`. But the `SET_GAME` reducer case unconditionally resets `settings: {}` as part of starting a clean session for the new game (this reset itself is correct and necessary — it's what stops a previous game's leftover settings, like "Spicy" intensity, from leaking into a new one). Because `setSettings` ran *before* `setGame`, the settings the player just chose were written, then immediately wiped out one dispatch later — by the time any gameplay screen read `settings.roundSeconds`, `settings.clueSeconds`, `settings.helpMode`, `settings.category`, etc., they were all back to `undefined`, silently falling back to hardcoded defaults. Every "adjust this setting" feature looked broken because the setting was thrown away one tick before gameplay could ever see it.

**Fix:** reordered `handleStart()` to call `setGame()` first (resets the session for the new game) and `setSettings(cfg)` second (applies the chosen config on top of the clean slate). Added a comment directly on the `SET_GAME` reducer case spelling out this ordering requirement, so it can't regress silently again. Verified every gameplay page (`ImpostorPlay`, `QuizPlay`, `FiveSecondPlay`, `MafiaPlay`, `KenyaTrivia`, `NaughtyDoDo`, `Gameplay`) already reads `settings.*` correctly — they were all victims of this same upstream bug, and are all fixed by this one change.

### 13. 5 Second Rule timer range extended to 45 seconds (`src/pages/GameSettings.jsx`, `src/pages/FiveSecondPlay.jsx`)
The "Seconds per round" stepper was capped at 15s; raised the max to 45s. Since individual countdown dots stop being readable (and would wrap into a cluttered grid) much past 12 seconds, `TickDots` now gracefully switches from discrete per-second dots to a slim countdown bar for rounds longer than 12s, while keeping the classic dot style for shorter rounds.

### 14. Impostor "Start Game" bounced to the home screen (`src/pages/GameSettings.jsx`)
`'impostor'` was missing from the `PLAY_ROUTES` map. `handleStart()` does `navigate(PLAY_ROUTES[gameId] ?? '/')` — since `PLAY_ROUTES['impostor']` was `undefined`, every Impostor game fell back to `navigate('/')`, which renders `SplashScreen`, which auto-navigates to `/home` after its intro animation. So pressing "START GAME →" appeared to silently bounce back to the home screen.
**Fix:** added `'impostor': '/play/impostor'` to `PLAY_ROUTES` (and an explicit `'impostor': _s => []` entry to `DECK_BUILDERS` for consistency with the other self-loading games, since `ImpostorPlay` builds its own deck internally). Cross-checked every other entry in `GAME_CONFIG` against both maps — no other games were missing.

### 15. "Did they get it right?" is now a tappable reveal-answer button (`src/pages/QuizPlay.jsx`)
Previously this was just a static label above the WRONG/CORRECT judge buttons. It's now a button: tapping it reveals the card's answer inline (and tapping again hides it), independent of the pre-game Hint/Reveal-Answer setting — so the host always has a one-tap way to double check the answer before judging, regardless of which help mode was chosen at game setup. Resets cleanly between questions.

## Earlier fixes (previous rounds)

### 1. Impostor settings leaking into every other game (`src/pages/GameSettings.jsx`)
The JSX block for Impostor's settings (`Number of Impostors`, `Category`) was missing its `{gameId === 'impostor' && (...)}` wrapper. It was an orphaned fragment that rendered unconditionally on **every game's** settings screen, and threw the file's brace count off by one. This was the root cause of "impostor errors scattered in other applications."
**Fix:** wrapped the block in the correct condition. Also added new settings blocks for Impostor timing, 5-Second-Rule timing, and Quiz hint/reveal mode — all properly scoped to their own `gameId`.

### 2. Literal `<strong>` text visible on screen (`src/pages/MafiaPlay.jsx`)
The night-result banner built its message with a JS template literal containing raw HTML (`` `💀 <strong>${name}</strong> was killed...` ``). Since this was plain text, not JSX, React displayed the tag characters literally instead of rendering bold text.
**Fix:** converted to real JSX (`<>💀 <strong>{name}</strong> was killed...</>`).

### 3. Bible Trivia visually identical to Mafia/Impostor (`src/pages/PlayerSetup.jsx`)
`bible-quiz` was configured with the exact same purple accent (`#9b5de5`) as both Mafia and Impostor, so it looked and felt like the same game.
**Fix:** gave Bible Trivia its own gold accent (`#ffd166`).

### 4. Heads Up tilt detection asymmetric / inconsistent (`src/hooks/useMotionControls.js`)
Two compounding problems:
- Fixed, **mismatched** thresholds (40° forward vs 30° backward) made "down" easier to trigger than "up" by design.
- The hook always read the portrait-frame `beta` axis. The moment the phone is held in landscape (as required for this game), the axis that actually captures forward/backward tilt becomes `gamma`, and its sign flips depending on whether the phone was rotated clockwise or counter-clockwise into landscape. The old code never checked `screen.orientation.angle`, so it was frequently reading the wrong axis.

**Fix:** rewrote the hook to:
- detect the exact landscape rotation via `screen.orientation.angle` and read the correct axis + sign for that rotation,
- use one symmetric threshold (22°) for both directions,
- auto-calibrate a neutral "flat" offset the instant landscape mode begins, since nobody holds a phone at a perfect 0°,
- smooth sensor noise with a rolling average,
- require the phone to swing back near neutral before re-arming, so one big tilt can't double-fire.

### 5. Hint vs. Reveal Answer setting (new, `src/pages/GameSettings.jsx` + `src/pages/QuizPlay.jsx`)
Added a pre-game choice for General Quiz and Bible Trivia: **Hint** (a nudge, no penalty) or **Reveal Answer** (shows the full answer on demand). Reveal mode works on every question; hint mode only shows when a card has a hint written for it.

### 6. Adjustable timer for 5 Second Rule (`src/pages/GameSettings.jsx` + `src/pages/FiveSecondPlay.jsx`)
Added a "Seconds per round" stepper (3–15s, default 5) in game settings. The countdown ring, tick dots, and timer logic all read this setting instead of a hardcoded `5`.

### 7. Adjustable Impostor timing (`src/pages/GameSettings.jsx` + `src/pages/ImpostorPlay.jsx`)
Added "Seconds per clue" (5–30s) and "Discussion time" (30–240s) steppers, replacing the previously hardcoded 12s/90s constants.

### 8. `cfg.category` default mismatch (latent bug, `src/pages/GameSettings.jsx`)
The shared `category` setting defaulted to `'Mixed 🎲'` (Kenya50's label-style option), but Impostor/5-Second-Rule/Quiz `<select>` elements use lowercase value-style options (`'mixed'`). This mismatch meant those dropdowns would render blank/uncontrolled. Fixed with a game-aware default.

### 9. Removed dead weight
Deleted `src/data/cards-charades.zip`, a stray backup archive that wasn't imported anywhere.

## Impostor — fun & interactivity polish
- New shared sound/haptic feedback hook (`src/hooks/useFeedback.js`), reused across the game's key moments:
  - word reveal → soft confirm tone + haptic
  - clue submit → two-tone chime
  - last 4 seconds of the clue timer → urgent tick
  - vote cast → confirm tone + haptic
  - redemption guess lock-in → confirm tone + haptic
  - win/lose → fanfare or stinger, fired automatically when a result is decided
- Deal-phase progress dots showing how far through the player lineup the phone has been passed
- Staggered entrance animations on the clue board, win screen, and role-reveal list
- A real "TIME'S UP" state for the discussion timer instead of silently sitting at 0:00
- "Play Again" now does a smooth in-app restart (new card, freshly reshuffled roles, full phase reset) instead of a jarring full-page reload

## Verification performed
No network access was available in the build environment, so a full `npm install && vite build` could not be run. Instead:
- Every touched file was checked for brace/paren balance.
- Every `.js`/`.jsx` file in the project (40+ files) was parsed with **esbuild** (bundled with a local dependency) — a real JS/JSX grammar check, not a heuristic. Zero syntax errors.
- The entire app was **bundled** from the `App.jsx` entry point through every route/page/data file using esbuild with minimal stubs for `react`/`react-dom`/`react-router-dom`, to verify every import resolves and every cross-file reference is valid. Zero resolution errors.
- Cross-checked every `GAME_CONFIG` entry against `PLAY_ROUTES` and `DECK_BUILDERS` to rule out any other missing-route class of bug. None found.

You should still do a real `npm install && npm run dev` smoke test before shipping, particularly to play-test the new motion-control calibration on a couple of real phones (it's been reasoned through carefully but not tested against live sensor hardware).


## Impostor — fun & interactivity polish
- New shared sound/haptic feedback hook (`src/hooks/useFeedback.js`), reused across the game's key moments:
  - word reveal → soft confirm tone + haptic
  - clue submit → two-tone chime
  - last 4 seconds of the clue timer → urgent tick
  - vote cast → confirm tone + haptic
  - redemption guess lock-in → confirm tone + haptic
  - win/lose → fanfare or stinger, fired automatically when a result is decided
- Deal-phase progress dots showing how far through the player lineup the phone has been passed
- Staggered entrance animations on the clue board, win screen, and role-reveal list
- A real "TIME'S UP" state for the discussion timer instead of silently sitting at 0:00
- "Play Again" now does a smooth in-app restart (new card, freshly reshuffled roles, full phase reset) instead of a jarring full-page reload

## Verification performed
No network access was available in the build environment, so a full `npm install && vite build` could not be run. Instead:
- Every touched file was checked for brace/paren balance.
- Every `.js`/`.jsx` file in the project (40+ files) was parsed with **esbuild** (bundled with a local dependency) — a real JS/JSX grammar check, not a heuristic. Zero syntax errors.
- The entire app was **bundled** from the `App.jsx` entry point through every route/page/data file using esbuild with minimal stubs for `react`/`react-dom`/`react-router-dom`, to verify every import resolves and every cross-file reference is valid. Zero resolution errors.

You should still do a real `npm install && npm run dev` smoke test before shipping, particularly to play-test the new motion-control calibration on a couple of real phones (it's been reasoned through carefully but not tested against live sensor hardware).
