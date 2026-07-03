# 🎉 Party Night

> **The ultimate party game app for Kenya — 11 games, one phone, zero setup.**

A fully offline-capable Progressive Web App (PWA) built with React + Vite. No accounts, no internet required to play, 100% free.

---

## Games

| Game | Type | Players | Age |
|---|---|---|---|
| 🎭 Charades | Action | 4–20 | Family |
| 🔄 Reverse Charades | Action | 4–20 | Family |
| 🇰🇪 Kenya at 50 | Trivia | 2–12 | Family |
| 🕵️ Mafia | Social deduction | 5–15 | 12+ |
| 🎲 Imposter Ludo | Board game | 2–4 | 12+ |
| 🫦 Truth or Dare | Prompt cards | 2–20 | 16+ |
| ⚡ Would You Rather | Prompt cards | 2+ | 16+ |
| 🤫 Never Have I Ever | Prompt cards | 3–20 | 16+ |
| 🍺 Do or Drink | Dare cards | 2–20 | 18+ |
| 🔥 Dare or Dare | Dare cards | 2–20 | 18+ |
| 🗂️ Naughty Naughty | Special (18+) | 2–20 | 18+ |

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Generate icons + splash screens (requires logo SVG in public/icons/)
npm run build:icons

# 3. Run in development
npm run dev

# 4. Build for production
npm run build

# 5. Preview the production build
npm run preview
```

---

## Project Structure

```
party-night/
├── index.html                        ← Full PWA meta tags, iOS splash, OG
├── vite.config.js                    ← Vite + VitePWA config
├── package.json
│
├── public/
│   ├── offline.html                  ← Offline fallback page
│   ├── og-image.png                  ← Social sharing image (auto-generated)
│   ├── favicon.svg
│   ├── icons/
│   │   ├── logo_icon_512.svg         ← Source SVG (place this manually)
│   │   ├── icon-72.png  … icon-512.png
│   │   ├── icon-maskable-192.png
│   │   └── icon-maskable-512.png
│   └── splash/
│       └── splash-*.png              ← iOS splash screens (auto-generated)
│
├── scripts/
│   └── convert-icons.js              ← Generates all PNG assets from SVG
│
└── src/
    ├── main.jsx                      ← Entry — imports registerSW first
    ├── App.jsx                       ← Router — all 16 routes
    ├── registerSW.js                 ← SW registration, install prompts
    ├── index.css                     ← Global styles, CSS variables
    ├── sw-custom.js                  ← Custom SW logic (reference / injectManifest)
    │
    ├── context/
    │   └── GameContext.jsx           ← Central state (useReducer)
    │
    ├── components/
    │   └── InstallBanner.jsx         ← Android prompt + iOS instructions
    │
    ├── pages/
    │   ├── Home.jsx                  ← Game hub, particle background
    │   ├── PlayerSetup.jsx           ← Shared player entry screen
    │   ├── GameSettings.jsx          ← Per-game config screen
    │   ├── ConsentGate.jsx           ← 18+ consent (Dare or Dare)
    │   ├── NaughtyConsent.jsx        ← Double-layer consent (Naughty Naughty)
    │   ├── Gameplay.jsx              ← Swipe-card screen (5 prompt games)
    │   ├── CharadesPlay.jsx          ← Timer + word reveal + team scoring
    │   ├── KenyaTrivia.jsx           ← Q&A with hints + point multipliers
    │   ├── MafiaPlay.jsx             ← Role deal + night/day + voting
    │   ├── LudoPlay.jsx              ← Board game + imposter power
    │   ├── NaughtyDoDo.jsx           ← Explicit dare screen + safe word
    │   └── Scoreboard.jsx            ← Confetti + leaderboard + play again
    │
    └── data/
        ├── cards-truth-dare.js       ← 57 cards · tame/medium/spicy
        ├── cards-wyr.js              ← 41 cards · clean/moderate/wild
        ├── cards-nhie.js             ← 48 statements · light/moderate/adult
        ├── cards-do-drink.js         ← 29 dares + sober alternatives
        ├── cards-dare-dare.js        ← 33 dares · hot/scorching/inferno
        ├── cards-kenya50.js          ← 64 questions · 6 categories · 3 difficulties
        ├── cards-charades.js         ← 350+ words · 13 Kenyan categories
        └── cards-naughty-dodo.js     ← 174 dares · all adult content
```

---

## PWA Features

### Installation
- **Android** — Chrome shows native "Add to Home Screen" prompt. `InstallBanner.jsx` also provides an in-app button.
- **iOS** — Safari doesn't support the native prompt. `InstallBanner.jsx` shows step-by-step instructions (Share → Add to Home Screen).

### Offline Support
All game content is cached on the first visit. Once installed, the app works with no internet connection:

| Cache | Strategy | Contents |
|---|---|---|
| `pn-static` | Cache First | App shell, JS, CSS bundles |
| `pn-fonts` | Cache First | Google Fonts files |
| `pn-images` | Cache First | Icons, logos, sprites |
| `pn-dynamic` | Network First | Runtime requests |
| Navigation | Network First + fallback | HTML routes → index.html → offline.html |

### Service Worker Lifecycle
1. **Install** — pre-caches the app shell and all static assets
2. **Activate** — deletes caches from previous versions, claims all tabs
3. **Fetch** — routes every request to the correct caching strategy
4. **Update** — detects new SW waiting, shows toast, reloads on confirmation
5. **Push** — ready for future push notifications (rematch challenges, etc.)
6. **Sync** — background sync hook for future score API

### Update Flow
```
New version deployed
    → SW detects update in background (polled every 60s)
    → "New version available" toast appears
    → User taps "Update"
    → SW sends SKIP_WAITING
    → Page reloads with new version
```

---

## Routes

| Path | Component | Guard |
|---|---|---|
| `/` | Home | — |
| `/setup/:gameId` | PlayerSetup | — |
| `/consent/dare-dare` | ConsentGate | RequirePlayers |
| `/consent/naughty` | NaughtyConsent | RequirePlayers |
| `/settings/:gameId` | GameSettings | RequirePlayers |
| `/play/truth-dare` | Gameplay | RequirePlayers |
| `/play/wyr` | Gameplay | RequirePlayers |
| `/play/nhie` | Gameplay | RequirePlayers |
| `/play/do-drink` | Gameplay | RequirePlayers |
| `/play/dare-dare` | Gameplay | RequirePlayers + RequireConsent |
| `/play/charades` | CharadesPlay | RequirePlayers |
| `/play/reverse-charades` | CharadesPlay (reverse) | RequirePlayers |
| `/play/kenya50` | KenyaTrivia | RequirePlayers |
| `/play/mafia` | MafiaPlay | RequirePlayers |
| `/play/imposter-ludo` | LudoPlay | RequirePlayers |
| `/play/naughty` | NaughtyDoDo | RequirePlayers + RequireConsent |
| `/scoreboard` | Scoreboard | RequirePlayers |

---

## GameContext

All game state lives in a single `useReducer` context. Key state:

```js
{
  gameId, gameName,        // active game
  players,                 // [{ id, name, color }]
  settings,                // per-game config object
  deck,                    // shuffled card array
  cardIndex, playerIndex,  // current position
  round,                   // round number
  scores,                  // [{ playerId, score, done, skipped }]
  consentGiven,            // 18+ consent flag
  gameStarted, gameOver,
}
```

Derived values computed automatically: `currentPlayer`, `currentCard`, `leaderboard`, `progress`.

---

## Card Data

Each deck file exports a `buildDeck(settings)` function that returns the right subset of cards based on the player's settings choice:

```js
import { buildDeck } from '../data/cards-truth-dare'

// In GameSettings.jsx, before startGame():
const deck = buildDeck(cfg.intensity)  // 'tame' | 'medium' | 'spicy'
setDeck(deck)                          // GameContext shuffles automatically
```

---

## CSS Variables

Defined in `index.css`, used throughout:

```css
--neon-pink:   #ff2d6b;   --neon-cyan:   #00f5d4;
--neon-amber:  #ffd60a;   --neon-purple: #9b5de5;
--neon-orange: #ff6b35;   --neon-blue:   #3a86ff;
--neon-green:  #39ff14;

--bg-base:    #0a0a0f;    --bg-surface:  #12121a;
--bg-raised:  #1a1a26;

--font-display: 'Syne', sans-serif;
--font-body:    'Inter', sans-serif;
--font-bebas:   'Bebas Neue', sans-serif;
```

---

## Deployment

The app must be served over **HTTPS** for the Service Worker to function.

### Vercel (recommended)
```bash
npm install -g vercel
vercel          # follow prompts — auto-detects Vite
```

### Netlify
```bash
npm run build
# Drag the dist/ folder to netlify.com/drop
# Or: npm install -g netlify-cli && netlify deploy --prod --dir=dist
```

### Cloudflare Pages
```bash
npm run build
# Push to GitHub → connect repo in Cloudflare Pages dashboard
# Build command: npm run build
# Output directory: dist
```

### _redirects (for Netlify/Cloudflare — enables client-side routing)
Create `public/_redirects`:
```
/*  /index.html  200
```

### vercel.json (for Vercel — same purpose)
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## Lighthouse Targets

After deployment, open Chrome DevTools → Lighthouse → Mobile:

| Category | Target |
|---|---|
| Performance | ≥ 95 |
| Progressive Web App | 100 |
| Accessibility | ≥ 95 |
| Best Practices | 100 |
| SEO | ≥ 90 |

---

## Design System

**Typography:** Syne 800 (headings/buttons) · Inter 400–700 (body) · Bebas Neue (scores/numbers)

**Motion:**
- Page transitions: `translateY(10px) → 0`, 280ms ease-out
- Card swipe: spring physics with rotation
- Chip entry: scale + translateY spring (0.22s)
- Confetti: canvas particle system, 80–90 particles, gravity + fade

**Content safety:**
- Naughty Naughty sits behind two full consent layers + per-player confirmation
- Safe word visible at all times during gameplay
- Penalty card (#16) sits out UI, not a dare

---

## Browser Support

| Browser | Install | Offline |
|---|---|---|
| Chrome Android | ✅ Native prompt | ✅ Full SW |
| Samsung Internet | ✅ Native prompt | ✅ Full SW |
| Safari iOS 14+ | ⚠️ Manual (instructions shown) | ✅ Full SW |
| Chrome Desktop | ✅ Address bar icon | ✅ Full SW |
| Firefox | ❌ No install | ✅ Partial SW |
| Edge | ✅ Native prompt | ✅ Full SW |

---

*Party Night v1.0.0 · Made for Kenya 🇰🇪*
