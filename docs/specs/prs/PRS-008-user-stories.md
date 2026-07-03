| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-008 | User Stories | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Express each significant capability as structured user stories (actor, goal, benefit, priority, acceptance criteria), giving the functional requirements a human-readable, testable framing.

**Related docs:** PRS-004/009-017 (the requirements these stories realize), PRS-006 (actors), PRS-018 (acceptance framework).

**Format:** `US-NNN` · **As** [actor, PRS-006 ID] **I want** [goal] **so that** [benefit]. · Priority (C/H/M) · Stage · Acceptance (given/when/then) · Realizes (requirement IDs). Acceptance criteria here are story-level; PRS-018 holds the platform-level acceptance framework.

---

## Onboarding & Guest Play

**US-001** · As PER-NEW I want to start playing without creating an account or reading rules so that I can join the fun immediately. · **C** · Stage 0
- *Given* a fresh app open, *when* I tap a game and add players, *then* I reach gameplay with no sign-up or tutorial required. · Realizes FR-ONB-001/002/003, FR-GST-001.

**US-002** · As PER-HOST I want the game catalog to be the first thing on screen so that I can pick something fast when energy dips. · **C** · Stage 0
- *Given* app open, *when* the home surface renders, *then* the playable catalog is visible and interactive within performance budget. · Realizes FR-ONB-001, NFR-PERF-003.

**US-003** · As PER-HOST I want an accidental refresh mid-setup to not wipe my player list so that I'm not embarrassed re-entering names. · **H** · Stage 0
- *Given* players added, *when* the app refreshes, *then* the player list is restored. · Realizes FR-GST-003.

## Settings Integrity (audit repair)

**US-004** · As PER-HOST I want every toggle I flip to actually change the game so that I can trust the app's controls. · **C** · Stage 0
- *Given* I disable sound (or vibration, or motion), *when* I play, *then* that feedback channel is genuinely off. · Realizes FR-SET-001/002/003.

**US-005** · As PER-HOST I want the timer/rounds I choose to be honored so that the game plays how I set it up. · **C** · Stage 0
- *Given* I set a game's timer, *when* the round runs, *then* it uses my value, not a hardcoded default. · Realizes FR-SET-005.

## Safety & Consent (audit repair, safety-critical)

**US-006** · As PER-SKEP I want to never land in explicit content without an explicit consent step so that I'm never ambushed. · **C** · Stage 0
- *Given* any navigation path to an 18+ game, *when* I would reach it, *then* a functioning consent flow intervenes first — with no bypass. · Realizes FR-SAF-001/002.

**US-007** · As PER-SKEP I want a visible safe word and a no-questions skip so that I can opt out of any dare without friction. · **C** · Stage 0
- *Given* an adult-content session, *when* I want out of a prompt, *then* the safe word is on-screen and a penalty-free skip is one tap away. · Realizes FR-SAF-003/004.

## Accounts, Profiles, Sync (Stage 2+)

**US-008** · As PER-IDENT I want to optionally sign in so that my points and history follow me across devices — without ever being forced to. · **C** · Stage 2
- *Given* I choose to sign in, *when* authenticated, *then* my profile/settings/points restore; *and given* I never sign in, *then* full guest play remains available. · Realizes FR-ACC-001/006, FR-SYN-002.

**US-009** · As PER-IDENT I want my profile invisible to strangers so that this never becomes a place to be browsed by people I don't know. · **C** · Stage 2
- *Given* a profile, *when* a non-friend, non-co-participant tries to view it, *then* it is not accessible. · Realizes FR-PRF-002, OOS-01.

**US-010** · As PER-SKEP/any player I want the app to never show others my losses or votes-against so that competition never becomes public humiliation. · **C** · Stage 3
- *Given* results, *when* displayed, *then* no shaming statistic about another player is shown. · Realizes FR-PRF-005, PN-KB-006 §5.

## Multiplayer & Rooms (Stage 2+)

**US-011** · As PER-HOST I want to open an online room and invite specific friends so that we can play together when we can't be in one place. · **C** · Stage 2
- *Given* I create a room, *when* I share its invite, *then* invited friends can join that specific room. · Realizes FR-ROM-*, FR-INV-* (PRS-012).

**US-012** · As PER-COMP I want public matchmaking to find me a game so that I can play competitively without organizing a group. · **H** · Stage 3
- *Given* I request a public match, *when* enough players are available, *then* I'm placed into a room for the chosen game. · Realizes FR-MM-* (PRS-012).

## Competitive, Points, Tournaments (Stage 3)

**US-013** · As PER-COMP I want my Party Points to be trustworthy so that rankings mean something. · **C** · Stage 3
- *Given* a scored competitive game, *when* points are awarded, *then* they are computed server-side and cannot be altered by a client. · Realizes FR-PP-*, NFR-SEC-003.

**US-014** · As PER-TOUR I want to enter a tournament and play scheduled matches so that I can compete for standing and bragging rights. · **H** · Stage 3
- *Given* I register, *when* the bracket runs, *then* I'm scheduled into matches and see verified results. · Realizes FR-TRN-* (PRS-012), FR-ACH-* (PRS-014).

**US-015** · As PER-REG I want casual play to never feel scored unless I opt in so that a Tuesday-night game stays relaxed. · **C** · Stage 3
- *Given* I play casually, *when* I have not opted into competitive mode, *then* no ranking/points pressure is applied. · Realizes PN-KB-004 §4; guarded by OOS-07.

## Content, Community, Rewards

**US-016** · As PER-REG I want new content packs so that games stay fresh. · **H** · Stage 4
- *Given* a published pack, *when* I obtain it, *then* it appears and, if offline-marked, keeps working offline afterward. · Realizes FR-CNT-* (PRS-015), NFR-OFF-002.

**US-017** · As PER-REG I want rewards for playing *with my group* so that the game recognizes social play, not solo grinding. · **H** · Stage 3
- *Given* a completed group game, *when* rewards apply, *then* they reinforce group play; no reward exists for solo daily-streak behavior. · Realizes FR-ACH-* (PRS-014), OOS-07.

**US-018** · As PER-REG I want to find the community without being forced into it so that Discord is a home, not a gate. · **M** · Stage 4
- *Given* community links, *when* I ignore them, *then* no in-app feature is withheld. · Realizes FR-COM-*/FR-DSC-* (PRS-013), PN-KB-006 §1.

## Notifications

**US-019** · As any player I want notifications off by default and only for things I committed to so that the app never nags me back. · **C** · Stage 2
- *Given* notification categories, *when* I install, *then* all are off; *and* only group/commitment categories can be enabled. · Realizes FR-NTF-001/002.

## PWA & Offline

**US-020** · As PER-HOST I want the app to work with the wifi off so that bad venue internet never breaks my party. · **C** · Stage 0
- *Given* first load completed, *when* the device is offline, *then* every core game is fully playable. · Realizes FR-PWA-003, NFR-OFF-001/003.

**US-021** · As PER-HOST I want an app update to never blow away the game we're in the middle of so that I'm never caught out mid-round. · **C** · Stage 0
- *Given* an update is ready, *when* it applies, *then* it does not destroy an in-progress game without my confirmation. · Realizes FR-PWA-004.

## Operators (Stage 3–4)

**US-022** · As ROLE-MOD I want to act on conduct reports but never be able to weaken safety gating so that safety is never one operator's mistake away from breaking. · **C** · Stage 4
- *Given* a report, *when* I act, *then* I can moderate conduct but cannot alter consent/age rules. · Realizes FR-ADM-002/005.

**US-023** · As ROLE-ADMIN I want to disable a broken game or pack platform-wide without a code deploy so that I can respond to incidents fast. · **H** · Stage 4
- *Given* a problematic module, *when* I disable it, *then* it is withdrawn platform-wide without a deployment. · Realizes FR-ADM-004.

**US-024** · As ROLE-SUP I want read access to resolve disputes without the power to change content or moderate so that support is appropriately scoped. · **H** · Stage 3+
- *Given* a dispute, *when* I investigate, *then* I can read the needed records and nothing more. · Realizes FR-ADM-006.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial 24 user stories under Directive 005, each traced to realizing requirements. |
