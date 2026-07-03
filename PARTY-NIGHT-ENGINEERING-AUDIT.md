# Party Night — Engineering Audit & Foundation Report
*Prepared: 2026-07-03 · Source: `PARTY NIGHT.zip` (source) + `dist.zip` (deployed build) · Every source file read.*

---

## 1. Executive Summary

**What Party Night is today:** a single-codebase, offline-first PWA built with React 18 + Vite 5, delivering ~13 pass-the-phone party games tailored for Kenya (Charades/Heads Up, Kenya at 50, Unajua quiz hub, Mafia, Impostor, 5 Second Rule, Truth or Dare, WYR, NHIE, Do or Drink, Dare or Dare, Naughty Naughty). No backend, no accounts, no analytics. All game content ships as JS data modules (~500+ cards, much of it genuinely localized — Sheng, Kenyan food, landmarks, celebs).

**Maturity:** a polished late-prototype / early-v1. The PWA plumbing and mobile UX craft are well above average for a project at this stage. The internals are what you'd expect from rapid, AI-assisted iteration: three overlapping sources of truth for game metadata, heavy copy-paste between game screens, dead code from abandoned features, and several settings/flows that exist in the UI but are silently ignored by gameplay.

**Biggest strengths**
1. **PWA implementation** — manifest, maskable icons, iOS splash screens, offline caching, prompt-based update flow with toast. Genuinely production-grade.
2. **Mobile UX engineering** — viewport lock with per-container scroll opt-in, safe-area insets everywhere, 44px touch targets, iOS zoom prevention, tilt controls with orientation-aware calibration.
3. **Content** — the Kenyan card decks are the moat. This is the hardest thing to replicate and it's already good.
4. **Game flow design** — pass-the-phone patterns (hold-to-reveal roles, hidden screens, private voting) are thoughtfully done.

**Biggest weaknesses**
1. **The 18+ consent system is disconnected** — `ConsentGate.jsx` and `NaughtyConsent.jsx` are fully built but no route renders them; Dare or Dare and Naughty Naughty are directly reachable. The README claims a consent flow that no longer exists.
2. **Settings that lie** — the four gameplay toggles in Settings (sound, vibration, motion, safe-word reminder) are persisted but never read by any game. Charades ignores its own timer/rounds settings. The accent-colour picker doesn't re-apply on reload and most UI hardcodes hex colours anyway.
3. **No engineering guardrails** — no TypeScript, no tests, no ESLint config (the `lint`/`typecheck` scripts reference tools that aren't configured), no CI.
4. **One 498 KB JS chunk** — every game and nearly all card data loads up front.
5. **Duplication** — 4 copies of Fisher-Yates shuffle, 2 sound engines, 2 nearly-identical quiz screens, 2 swipe-card implementations, 3 partially-conflicting game-metadata registries.

---

## 2. Technology Stack

| Layer | Technology | Notes |
|---|---|---|
| UI | React 18.3 (JSX, no TS) | StrictMode on |
| Routing | react-router-dom 6.26 | `BrowserRouter`, ~25 routes |
| Build | Vite 5.4 + @vitejs/plugin-react | manualChunks: react / router |
| PWA | vite-plugin-pwa 0.20 (`generateSW`) + Workbox 7 | prompt-style updates |
| State | React Context + `useReducer` (GameContext), Context + `useState` (ThemeContext) | plus per-game local state |
| Styling | Inline styles + CSS custom properties in `index.css` | no Tailwind/CSS-modules despite README mention |
| Fonts | Google Fonts (Syne, Inter, Bebas Neue) | loaded twice: `<link>` in index.html **and** `@import` in index.css |
| Audio/Haptics | Web Audio API oscillators + `navigator.vibrate` | two parallel implementations |
| Sensors | DeviceOrientation API (tilt controls) | iOS 13+ permission flow handled |
| Icon pipeline | `sharp` via `scripts/convert-icons.js` | prebuild hook |
| Hosting | Vercel (`.vercel/` present), `_redirects` for Netlify/CF | SPA fallback |
| Persistence | `sessionStorage` (players, splash-seen), `localStorage` (theme, toggles, install-dismissed) | no IndexedDB |

**Red flags in package.json**
- `"build": "^0.1.4"` in `dependencies` — a junk npm package, almost certainly added by accident. Supply-chain risk; remove.
- `lint` and `typecheck` scripts exist but there's no ESLint config, no `tsconfig.json`, and no eslint/typescript devDependencies — both scripts fail.
- Build artifacts (`sw.js`, `workbox-5b3f2944.js`, `dist/`) and `node_modules/` committed inside the source zip.

---

## 3. Folder Structure

```
PARTY NIGHT/
├── index.html            ← exemplary PWA head: meta, OG, iOS splash links, critical CSS, loading skeleton
├── vite.config.js        ← VitePWA config (manifest, workbox, runtime caching), manualChunks
├── sw.js, workbox-*.js   ← ⚠ committed build artifacts (should be gitignored)
├── DEPLOY.html           ← ⚠ stray file
├── public/
│   ├── icons/ (13)       ← full icon set incl. maskable + shortcuts
│   ├── splash/ (12)      ← iOS splash screens, all major devices
│   ├── screenshots/      ← manifest screenshots
│   ├── offline.html      ← offline fallback page
│   └── _redirects        ← SPA fallback for Netlify/CF
├── scripts/convert-icons.js ← sharp-based icon/splash generator
└── src/
    ├── main.jsx          ← entry; imports registerSW first
    ├── App.jsx           ← all routes; Wrap/GameWrap transition shells; RequirePlayers guard
    ├── index.css         ← design tokens, viewport lock, animations, utilities
    ├── registerSW.js     ← hand-rolled SW registration, update toast, offline banners, install prompt
    ├── sw-custom.js      ← ⚠ reference-only custom SW; NOT used by the generateSW build
    ├── context/
    │   ├── GameContext.jsx   ← session state: players, deck, scores, turn (useReducer)
    │   └── ThemeContext.jsx  ← dark/light tokens applied to :root; ThemeToggle component
    ├── components/InstallBanner.jsx ← Android prompt + iOS instructions bottom sheet
    ├── hooks/
    │   ├── useFeedback.js      ← shared tones + haptics (the good one)
    │   ├── useInfiniteCards.js ← endless deck w/ reshuffle, recent-avoidance, text variation
    │   └── useMotionControls.js← tilt detection w/ orientation mapping, calibration, smoothing
    ├── utils/cardSequence.js   ← seam-safe multi-lap shuffle
    ├── pages/ (19 files)       ← per-game screens + shared flow screens
    └── data/ (13 files)        ← card decks, each with buildDeck()-style API
```

**Dead files:** `LudoPlay.jsx` (20.6 KB — its routes redirect to /home), `ConsentGate.jsx` (12.6 KB) and `NaughtyConsent.jsx` (15.8 KB) (no routes), `sw-custom.js` (10.3 KB, never bundled).

---

## 4. Architecture Review

### Frontend architecture
- **Routing:** flat, declarative, readable. `Wrap` (scrollable page) vs `GameWrap` (locked game screen) is a nice distinction. Guard: `RequirePlayers` only. The README's `RequireConsent` guard **does not exist in code**.
- **State:** GameContext is a clean reducer, but adoption is inconsistent:
  - Fully driven by context: Truth/Dare, WYR, NHIE, Do or Drink, Dare or Dare (`Gameplay.jsx`), Scoreboard.
  - Partially: KenyaTrivia, QuizPlay, FiveSecondPlay, CharadesHeadsUp (read `players`/`settings`, call `addScore`, but run their own decks/turn logic — FiveSecondPlay even keeps a **duplicate parallel score object** alongside `addScore`).
  - Not at all: Kenya50Play (own team state, own embedded deck), MafiaPlay, ImpostorPlay (own phase machines).
  
  This isn't wrong per se — deduction games genuinely need richer state than the swipe-deck reducer — but the boundary is undocumented and the half-in/half-out games create bugs (two score systems).
- **Game metadata is triplicated:** `GAME_CONFIG` (PlayerSetup), `CATEGORIES` (Home), `MODES` (UnajuaHub), plus `DECK_BUILDERS`/`PLAY_ROUTES` (GameSettings). The changelog shows this already caused a shipped bug (Impostor missing from PLAY_ROUTES). One registry should own: id, name, icon, accent, players min/max, intensity, route chain, deck builder, settings schema.
- **Reducer defects:** `GIVE_CONSENT` and `NEXT_PLAYER` action types exist, are dispatched/exported, but have **no reducer case** — `consentGiven` can never become true (moot only because the consent screens are unrouted).
- **Settings pipeline is fragile:** one kitchen-sink `cfg` object with 20 defaults shared by all games; label-vs-key mismatches patched case-by-case (`'Medium 🟡'.split(' ')[0].toLowerCase()`, `LABEL_TO_DECK_KEY`, `normDifficulty`). The SET_GAME-before-SET_SETTINGS ordering constraint is documented only in comments — a per-game settings schema would eliminate the whole bug class.
- **Backend:** none. Fine for current scope.

### Bugs found during this audit (beyond the changelog's fixes)
| # | Severity | Issue |
|---|---|---|
| B1 | **High (safety)** | Consent gates unreachable: 18+ games (`dare-dare`, `naughty`) go straight to gameplay. `ConsentGate`/`NaughtyConsent` orphaned; `GIVE_CONSENT` reducer case missing. |
| B2 | High | Settings toggles (`pn_sound`, `pn_vibration`, `pn_motion`, `pn_safeword_reminder`) written but read by **zero** game code. Users toggle "Sound effects off" and sounds keep playing. |
| B3 | Medium | Charades/Heads-Up ignores `settings.timer` (hardcoded 60s) and `settings.rounds` (always exactly 1 round per player) — the GameSettings screen offers both. |
| B4 | Medium | Mafia role balance: with 8+ players the code pushes **only** a Godfather (`if (count>=8) push('godfather') else push(...mafia)`) — one mafioso for 8–15 players. Detective role exists but has **no night investigation step**. Doctor only acts from night 2. |
| B5 | Medium | Accent colour picker: only re-applied on click; on reload nothing reads `pn_accent`, and most components hardcode hex colours, so the feature barely works. |
| B6 | Medium | Light mode is half-broken: many screens hardcode dark-only colours (`rgba(255,255,255,…)` text, `#0a0a0f` gradients); index.css even resorts to `[style*="rgba(255,255,255,0.35)"]` attribute-selector overrides. |
| B7 | Low | Impostor with 2 impostors: catching one → civilian win; the second impostor is ignored. |
| B8 | Low | `MafiaPlay` `Btn` box-shadow builds `rgba(ff2d6b, 0.35)` (hex inside rgba) — invalid CSS, silently dropped. |
| B9 | Low | `Home` BottomNav "Home" tab and `ScrollReset` call `window.scrollTo` — but the window never scrolls (viewport is locked; `<main>` scrolls) — no-ops. |
| B10 | Low | Mafia & 5-Second "Play Again" = `window.location.reload()` (full app reload); Impostor does it properly in-app. |
| B11 | Low | Game-count inconsistency: README says 11 games, manifest says 12, index.html title & Home say 13. |
| B12 | Low | `Gameplay` `onTouchMove={e => e.preventDefault()}` — React attaches touchmove passively; the call warns and does nothing (CSS `touch-action:none` is doing the real work). |
| B13 | Low | WYR VoteBar tallies "%" from a single device's taps — with one vote it always shows 100/0; fake data presented as results. |

---

## 5. UI / UX Review

**Strengths:** consistent neon-dark identity (Syne/Inter/Bebas + neon palette); excellent micro-interactions (chip springs, card swipe with rotation + threshold overlays, staggered entrances, confetti, urgency states on timers); phase-based game flows are clear; pass-the-phone privacy patterns (hold-to-reveal, hidden interstitials) are genuinely well designed; safe-areas and touch-target sizing consistently respected.

**Should improve:**
1. **Design-system extraction.** Buttons, headers, setting rows, player avatars, timer arcs, progress bars, bottom CTA bars are re-implemented inline in nearly every file with slightly drifting values. `MafiaPlay.Btn`, `ImpostorPlay.PrimaryBtn`, `primaryBtn()` in CharadesHeadsUp, `btn()` in Kenya50Play are four hand-rolled versions of the same button.
2. **Light theme** — either finish it (replace hardcoded colours with tokens) or remove the toggle. Half-working is worse than absent.
3. **Accessibility:** icon-only buttons missing labels in several screens (⏸, ✕, 📤); low-contrast secondary text (`rgba(255,255,255,0.2)` on near-black fails WCAG); overlays lack focus management; `user-scalable=no` blocks zoom (understandable for gameplay, but a known a11y trade-off — consider allowing zoom on non-game pages); colour is often the only signal for game intensity.
4. **`confirm()` dialogs** in Gameplay/NaughtyDoDo/FiveSecondPlay clash with the app's polish (and look terrible in standalone PWA mode). CharadesHeadsUp/Kenya50Play already have a nicer double-tap-to-confirm pattern — standardize it.
5. **Landscape/tablet:** the layout is a phone-width column (`maxWidth: 480px`) — fine for now, but tablets get a stretched phone UI. The stated goal includes tablets/desktop; a responsive strategy is needed eventually.

---

## 6. PWA Review

**Verdict: the strongest part of the codebase.**

- **Installability:** complete manifest (name, ids, categories, shortcuts to ToD/Charades, screenshots, maskable + any icons, display_override). Custom `InstallBanner` handles Android `beforeinstallprompt` and iOS step-by-step instructions, with 7-day dismissal memory. Home also has a manual Install drawer.
- **Offline:** `generateSW` precaches the full build (all games + data are in the precached JS, so gameplay is 100% offline after first visit). Runtime caching: Google Fonts CSS (SWR, 1y), font files (CacheFirst, 1y), navigations (NetworkFirst, 5s timeout). Offline/online status banners in registerSW.js.
- **Updates:** `registerType: 'prompt'`, 60s update polling, `updateViaCache: 'none'`, waiting-worker detection → toast → SKIP_WAITING → controllerchange reload. Correct and user-friendly.
- **Issues (all minor):**
  1. `sw-custom.js` documents push/sync/message handlers that are **not in the generated SW** — the README's "Push ready / Background sync" claims are aspirational. Moving to `injectManifest` would make it real.
  2. `public/offline.html` is precached but never used as a navigation fallback (NetworkFirst falls back to cached index.html, which is fine — offline.html is effectively dead).
  3. `includeAssets` duplicates what `globPatterns` already precaches.
  4. Manifest lacks an `id` field; `theme-color` metas are identical for both schemes while ThemeContext swaps them at runtime anyway.
  5. Committed `sw.js`/`workbox-*.js` at repo root will confuse future builds — delete and gitignore.

---

## 7. Code Quality Review

**Duplication (top offenders)**
- Fisher-Yates shuffle ×4 (GameContext, useInfiniteCards, cardSequence, MafiaPlay/ImpostorPlay inline).
- Sound engine ×2: `useFeedback` (general) and `useSound` inside CharadesHeadsUp (older copy, including duplicated audio-unlock listener code).
- `KenyaTrivia.jsx` vs `QuizPlay.jsx`: ~90% identical (TimerArc, RevealOverlay, judge flow). KenyaTrivia is QuizPlay minus lazy loading.
- Swipe-card mechanics ×2: `Gameplay.jsx` and `NaughtyDoDo.jsx`.
- `TimerArc` ×2, countdown rings ×3, player-avatar strips ×5, fixed-bottom-CTA gradient bars ×8, hold-to-reveal cards ×2 (Mafia RoleCard, Impostor WordRevealCard).
- Kenya50Play embeds a 115-card deck **inside the component** while `data/cards-kenya50.js` holds a separate quiz deck — inconsistent data placement.
- CHANGELOG-FIXES.md itself has its last two sections duplicated verbatim.

**Dead code / debt**
- LudoPlay (routes redirect home), ConsentGate, NaughtyConsent, sw-custom.js, `GIVE_CONSENT`/`NEXT_PLAYER` actions, `KENYA50_DECK` vs cards-kenya50 duplication, `useFeedback` unused exports in some games, offline.html, `DEPLOY.html`, committed build artifacts, junk `build` dependency.
- Comment style shows AI-iteration artifacts ("CHANGED:", "CRITICAL:", inconsistent formatting between files).

**Anti-patterns**
- Inline `<style>` tags with keyframes inside components (re-parsed per mount; some duplicated globally in index.css).
- Registry maps that must be kept in sync manually (already bit them once).
- `window.__pn_*` globals as the bridge between registerSW.js and React (works, but an event/module boundary would be cleaner).
- No error boundaries — a render error in any game white-screens the app.

**Positive:** storage access consistently try/catch-wrapped; timers consistently cleaned up in effects; the newer hooks (useMotionControls, useInfiniteCards, cardSequence) are genuinely well-engineered and documented.

---

## 8. Performance Review

- **Bundle (from dist.zip):** `index-*.js` **497.8 KB** (~everything), `router-*.js` 156.3 KB, `react-*.js` **0 KB** — the manualChunks config isn't doing what it intends (the react chunk is empty; react-dom appears to have landed elsewhere). Only the two quiz decks are lazy (7.6 + 5.6 KB). CSS 5.9 KB.
- **Opportunity:** route-level `React.lazy` per game + per-deck dynamic imports would cut initial JS by ~60–70%. For an offline-first PWA this matters less after install (everything's precached anyway), but first-visit performance on Kenyan mobile networks is exactly the audience-critical path.
- **Fonts:** loaded twice (link + CSS `@import` — the @import is render-blocking inside the bundle CSS); Syne is additionally @imported *inside SVG `<style>`* in the logo components. Self-hosting 3 font files would remove the fonts.googleapis.com dependency entirely (truly offline first visit, too).
- **Runtime:** canvas particle fields (Home 28 dots, Scoreboard 90 confetti) run rAF continuously while mounted — fine, properly cleaned up. Leaderboard derivation in GameContext re-sorts on every render — trivial at this scale. `Home` re-creates the pressed-state per card with individual useState — fine.
- **Loading skeleton** in index.html prevents white flash — good.

---

## 9. Security Review

Surface is small (no backend, no user data leaves the device). Findings:
1. **`build` npm package in dependencies** — unvetted junk package; remove immediately (supply-chain).
2. **No CSP** — inline styles/scripts everywhere make a strict CSP hard, but a baseline (`default-src 'self'` + fonts) is achievable and worthwhile before any backend exists.
3. `innerHTML` in registerSW.js toasts — static strings only, no injection path today; keep it that way or switch to DOM APIs.
4. 18+ content gating is a **trust & safety** issue rather than classic security: currently one tap from Home (see B1). Age/consent gates must return before any public launch.
5. Future-proofing: when Party Points / accounts arrive, none of today's client-side patterns (localStorage state, client-computed scores) can be trusted — plan server-authoritative from day one for anything with value attached.

---

## 10. Scalability Review (→ multiplayer platform)

**Verdict: the product foundation scales; the code organization doesn't yet. Nothing here forces a rewrite.**

| Future requirement | Current state | What's needed |
|---|---|---|
| Multiplayer / rooms / WebSockets | Everything is single-device, in-memory | A backend (rooms service + WS). The **phase-machine structure** already present in Mafia/Impostor is conceptually exactly what a server-authoritative game loop needs — extract game logic from components into pure reducers/state machines and they become portable to the server. |
| Matchmaking / tournaments | N/A | Server-side; UI shells reusable |
| Auth | None (by design) | Add optional auth; keep guest-first UX — "no account needed" is a brand asset, don't lose it |
| Party Points | Client-side scores | Server-authoritative ledger; current scoring UIs reusable |
| Public/private rooms | N/A | Room model + invite links (PWA share targets help) |
| Admin dashboard | N/A | Separate app; card content should move from JS modules to a CMS/DB with a build-time export for the offline bundle |

**Keep:** PWA shell, design language, card content, pass-the-phone modes (they remain a differentiator even in a multiplayer world), phase-machine game designs.
**Change before platform work:** single game registry; game logic extracted from JSX into testable modules; TypeScript; a thin "game engine" interface (`init(settings, players) → state`, `dispatch(action) → state`, `selectors`) that both local and networked play can drive.

---

## 11. Game-by-Game Review

| Game | Implementation quality | Notes & improvements |
|---|---|---|
| **Gameplay.jsx** (ToD, WYR, NHIE, Do/Drink, Dare/Dare) | **Good** | Best example of context-driven reuse; swipe physics solid. WYR vote bar is fake-data (B13); NHIE "lives" setting collected but unused; deck-exhausted → scoreboard flow clean. |
| **CharadesHeadsUp** (+Reverse, Unajua HU) | **Very good** mechanics, **medium** integration | Tilt engine is the most sophisticated code in the app (calibration, smoothing, re-arm). But ignores timer/rounds settings (B3), duplicates the sound engine, timer-pauses in portrait (nice). |
| **Kenya50Play** (team word race) | **Good** game design, **poor** placement | Checklist-vs-live scoring is a smart host affordance. Deck embedded in component; doesn't use PlayerSetup/GameContext at all (route even skips RequirePlayers); no Scoreboard integration. |
| **KenyaTrivia** | Good | Near-clone of QuizPlay — merge them (KenyaTrivia = QuizPlay with a deck prop). |
| **QuizPlay** (General/Bible) | **Good** | Lazy deck loading, empty-deck error state, hint/reveal modes — the most defensively-coded screen. |
| **MafiaPlay** | **Good** flow, **medium** rules | Excellent pass-phone ceremony. Role bugs: 1 mafioso at 8+ players, detective never investigates, doctor idle night 1 (B4). Reload-based replay (B10). |
| **ImpostorPlay** | **Very good** | Most complete architecture: settings respected, feedback hook used, multi-round scores, in-app replay, redemption mechanic. Two-impostor edge case (B7). The template the other deduction games should follow. |
| **FiveSecondPlay** | Good | Respects settings (rounds/category/seconds); adaptive TickDots→bar; duplicate score state alongside addScore; reload-based replay. |
| **NaughtyDoDo** | Good | Safe-word banner + silent-skip are excellent safety UX; penalty card handled. But reachable without any consent gate (B1) and duplicates Gameplay's swipe code. |
| **LudoPlay** | Dead | 20 KB of unrouted board-game code. Decide: finish or delete (delete from bundle either way — keep in git history). |
| **ConsentGate / NaughtyConsent** | Well-built, dead | Re-route them; the double-layer + per-player consent design is right and already written. |

---

## 12. Preservation Analysis (Phase 3)

### KEEP (as-is)
- All card data files (`src/data/*`) — the content moat
- PWA layer: vite.config manifest/workbox config, index.html head, icons/splash pipeline, `scripts/convert-icons.js`
- InstallBanner, registerSW update/offline UX (minor refactor optional)
- `useMotionControls`, `useInfiniteCards`, `cardSequence`, `useFeedback`
- Brand system: logo SVGs, palette, typography, motion vocabulary
- ImpostorPlay (reference implementation)

### KEEP WITH IMPROVEMENTS
- GameContext — add missing reducer cases, or split into session (players) + per-game state; keep sessionStorage hydration
- Gameplay.jsx — absorb NaughtyDoDo's variant via props; fix WYR voting
- MafiaPlay — fix role distribution, add detective night step, in-app replay
- CharadesHeadsUp — wire settings, adopt useFeedback
- QuizPlay — absorb KenyaTrivia
- FiveSecondPlay — drop duplicate score state, in-app replay
- Kenya50Play — move deck to data/, hook into shared scoreboard
- Settings page — wire the four toggles into useFeedback/motion hooks, fix accent persistence (or cut accent feature)
- ThemeContext — keep, but finish light mode or remove toggle

### REFACTOR
- Game metadata: merge GAME_CONFIG + Home CATEGORIES + UnajuaHub MODES + DECK_BUILDERS + PLAY_ROUTES into one `games/registry.js` with per-game settings schemas
- Extract shared UI kit: Button, Screen/Header, SettingRow/Stepper/Toggle, PlayerAvatar strip, TimerArc/CountdownRing, BottomCTA, HoldToReveal
- One shuffle util; one sound engine
- Route-level code splitting (React.lazy per game)
- Consent flow: re-route ConsentGate/NaughtyConsent, add RequireConsent guard, implement GIVE_CONSENT

### REPLACE / REMOVE
- LudoPlay (remove from bundle; revisit later as a proper project)
- sw-custom.js (either adopt via injectManifest or delete)
- Committed build artifacts (sw.js, workbox-*.js, dist/), DEPLOY.html, `build` npm package
- `confirm()` dialogs → in-app confirm pattern
- Google Fonts CDN dependency → self-hosted fonts

---

## 13. Roadmap (Phase 4)

**Phase 0 — Hygiene (days)**
Remove junk dependency + build artifacts; add ESLint + Prettier (make the existing scripts real); fix B1 (consent routes + guard + reducer case) and B2 (wire settings toggles); reconcile the 11/12/13 game count; add error boundary.

**Phase 1 — Consolidation (1–2 weeks)**
Single game registry with settings schemas; extract shared UI kit + hooks (shuffle, sound); merge KenyaTrivia→QuizPlay and NaughtyDoDo→Gameplay variant; fix Mafia roles, Charades settings, accent/light-theme decision; route-level lazy loading; self-host fonts. *Everything above is incremental — no rewrite.*

**Phase 2 — Hardening (1–2 weeks, overlaps)**
TypeScript migration (start with data files + registry + context, then screens); vitest + React Testing Library for reducers/hooks/deck builders; CI (lint, typecheck, test, build, Lighthouse budget); extract game logic into pure modules (prep for server reuse).

**Phase 3 — Platform foundations (design first, then build)**
Backend service (rooms, auth-optional identity, WS); server-authoritative game loop reusing the extracted phase machines; Party Points ledger; content pipeline (cards → DB/CMS with offline export); admin dashboard as separate app. Local pass-the-phone mode remains a first-class, offline, no-account experience.

---

## 14. Questions Before Any Production Code (Phase 5)

**Product / priority**
1. What is the next milestone: polish & grow the current single-phone app, or start multiplayer platform work? (The roadmap order above assumes polish-first; platform work amplifies whatever code quality exists when it starts.)
2. Ludo: finish it or drop it from scope?
3. The consent flow: restore the previously-built double-layer gates as-is, or redesign? (I strongly recommend restoring before any wider distribution.)
4. Light mode + accent themes: finish, or cut to reduce surface? (Cutting is cheaper; the app's identity is the dark neon look.)
5. Is the canonical game count 13? (Charades, Reverse Charades, Unajua HU, Kenya Quiz, General Quiz, Bible Trivia, Kenya at 50, Mafia, Impostor, 5-Second, ToD, WYR, NHIE, Do/Drink, Dare/Dare, Naughty = 16 routes by my count, depending on how the Unajua hub modes are counted.)

**Technical**
6. TypeScript migration — approve? (Recommended before platform work; incremental, data-files-first.)
7. Testing bar — is reducers/hooks/deck-builders coverage + a Playwright smoke flow acceptable as the initial target?
8. Hosting/deploy — Vercel is set up; is that the committed platform (affects SW headers, redirects, future backend colocation)?
9. Is there a git history for this project, or are the zips the only source of truth? (Affects how safely refactors can proceed; I'd initialize a proper repo before Phase 1.)
10. Analytics: currently "no data collected" is a stated brand promise on the Home screen. Does that hold, or is privacy-respecting local/aggregate telemetry acceptable? (Changes performance monitoring options.)
11. For the future backend: any constraints on stack/region/cost (e.g., Kenyan data-residency preferences, M-Pesa integration ambitions for Party Points)?
12. Are the existing dist.zip deployment and the source zip in sync? (dist manifest says "12 games" while source says 13 — the deployed build appears one iteration behind the source.)

---

*End of report.*
