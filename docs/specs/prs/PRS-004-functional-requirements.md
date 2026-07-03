| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-004 | Functional Requirements — Platform Core | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The functional requirement catalog for platform-core behaviors: onboarding, guest play, accounts & authentication, profiles, settings, PWA installation, notifications, safety & content gating, synchronization, and administration. Domain-specific catalogs live in PRS-009..017 (allocation map in §1) — **every requirement in this library has exactly one home document** (PN-GOV-004 §1.2).

**Related docs:** PRS-000 (conventions), PRS-005 (NFRs), PRS-010..015 (domain catalogs), PRS-018 (acceptance framework), PRS-020 (traceability roll-up).

---

## 1. Requirement Allocation Map (One Home Per Requirement)

| Domain | Code | Home document |
|---|---|---|
| Onboarding, guest play, accounts/auth, profiles, settings, PWA, notifications, safety gating, sync, administration | ONB, GST, ACC, PRF, SET, PWA, NTF, SAF, SYN, ADM | **This document** |
| Platform-wide structural requirements | PLT | PRS-009 |
| Offline gameplay | OFF | PRS-010 |
| Online connectivity behavior | ONL | PRS-011 |
| Rooms, invitations, matchmaking, multiplayer sessions, tournaments | ROM, INV, MM, MPS, TRN | PRS-012 |
| Community, Discord, conduct moderation | COM, DSC, MODC | PRS-013 |
| Party Points, achievements, rewards | PP, ACH | PRS-014 |
| Content packs & content management | CNT | PRS-015 |
| Accessibility (functional) | A11Y | PRS-016 |
| Analytics & observability | ANL | PRS-017 |
| Non-functional (all) | NFR-* | PRS-005 |

**Requirement format:** `FR-<CODE>-NNN` · normative statement (shall / shall not / must) · Stage (0–5, per PRS-003 §1) · Priority (**C** = stage cannot ship without it; **H** = high; **M** = medium) · Trace (originating KB/BP/GOV sections). Verification is governed by PRS-018.

## 2. Onboarding (ONB)

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-ONB-001 | The app shall present a playable game catalog as the primary surface of the home screen, reachable from cold start without any interstitial requiring user input. | 0 | C | PN-KB-001 §4.2 (VO-01) |
| FR-ONB-002 | The app shall not require reading any instructions, tutorial, or rules screen before a first game can be started; per-game guidance shall be available in-context but skippable. | 0 | C | PN-KB-003 §3 |
| FR-ONB-003 | First launch shall not present account creation, sign-in, or marketing prompts before the user reaches the game catalog. | 0 | C | PN-KB-001 §5 "Play Now, Ask Never" |
| FR-ONB-004 | The splash screen shall be shown at most once per session and shall be skipped entirely for returning sessions. | 0 | H | VO-01; existing behavior preserved (audit) |
| FR-ONB-005 | Each game's catalog entry shall display: name, icon, player count range, and intensity rating, sourced from the single game registry. | 0/1 | C | PN-GOV-004 §1.2, PN-BP-001 §4 |
| FR-ONB-006 | Games rated 18+ shall be visually distinguished in the catalog by more than color alone. | 0 | C | PN-GOV-019 §1, PN-KB-008 §4 |

## 3. Guest Play (GST)

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-GST-001 | Every core game shall be fully playable as a guest, with no account, no network connection, and no payment, permanently. | 0 | C | PN-GOV-001 §3.2, PN-BP-001 §9 (VO-02, VO-03) |
| FR-GST-002 | Guest player setup shall accept 2–20 locally-entered player names (per-game min/max from the registry) with per-player visual identity (color/avatar), persisted for the duration of the session. | 0 | C | Existing product behavior; PN-KB-004 §2 |
| FR-GST-003 | A guest session interrupted by app refresh or accidental close shall recover its player list without re-entry. | 0 | H | Audit (sessionStorage hydration exists); The Host persona |
| FR-GST-004 | No guest-visible surface shall represent guest mode as inferior, trial, or limited relative to identified mode. | 2+ | C | PN-KB-003 §8, PN-BP-001 §9 |
| FR-GST-005 | Guest-mode data shall remain on-device only; the platform shall not transmit guest gameplay data off-device. | 0 | C | PN-GOV-019 §3 |

## 4. Accounts & Authentication (ACC)

All Stage 2+ — no account system exists or is built before then (PN-BP-001 §4).

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-ACC-001 | Account creation shall be optional, and shall be required only for: online multiplayer participation, Party Points accrual, tournament entry, and cross-device sync. | 2 | C | PN-BP-001 §9, PN-KB-001 §5 |
| FR-ACC-002 | No feature available to guests at the time an account system launches shall thereafter require an account. | 2 | C | PN-BP-001 §9 (Constitutional-weight boundary) |
| FR-ACC-003 | Account creation shall require the minimum data necessary for the features it unlocks and shall not require real-name identity. | 2 | C | PN-GOV-019 §3 |
| FR-ACC-004 | The platform shall provide account sign-in across devices such that an identified player's profile, Party Points, and achievements are available on any supported device after authentication. | 2 | H | PN-BP-001 §4 Identity/Profiles |
| FR-ACC-005 | Users shall be able to delete their account and associated server-side data; deletion shall not disable guest/offline play on their device. | 2 | C | PN-GOV-019 §3 |
| FR-ACC-006 | Authentication state shall never be required to launch the app or reach the game catalog. | 2 | C | FR-ONB-003 extended; PN-BP-001 §9 |
| FR-ACC-007 | The platform shall rate-limit and protect authentication surfaces against automated abuse. | 2 | C | PN-GOV-019 §5 |

## 5. Profiles (PRF)

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-PRF-001 | An identified player shall have a profile containing at minimum: display name, optional avatar, and privacy settings. | 2 | C | PN-BP-001 §4 |
| FR-PRF-002 | Profiles shall not be browsable or searchable by strangers; profile visibility shall be limited to co-participants in a shared room, friends, and tournament contexts the player has entered. | 2 | C | OOS-01, PN-KB-006 §4 |
| FR-PRF-003 | Display names shall pass content moderation rules before becoming visible to other players. | 2 | C | PN-GOV-019 §4, PN-KB-006 §3 |
| FR-PRF-004 | A profile shall record gameplay history (games played, wins, Party Points) visible to its owner; public exposure of any element shall be owner-opt-in. | 3 | H | PN-KB-006 §5 |
| FR-PRF-005 | No profile surface shall display shaming statistics (losses, votes-against, lowest scores) about another player. | 3 | C | PN-KB-006 §5 |

## 6. Settings (SET)

These requirements repair audit findings RISK-005/DEBT — settings that exist but lie.

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-SET-001 | Every user-visible setting shall be functionally consumed by the behavior it describes; the platform shall not present a setting that has no effect. | 0 | C | Audit RISK-005; PN-KB-003 §6 (false-confidence principle, applied to settings) |
| FR-SET-002 | Sound-effects and vibration toggles shall gate all gameplay audio/haptic feedback respectively, across every game. | 0 | C | RISK-005 repair |
| FR-SET-003 | The motion-controls toggle shall gate tilt-based input in all motion-capable games, with on-screen button fallback always available when disabled. | 0 | C | RISK-005 repair; PN-KB-007 §5 |
| FR-SET-004 | Settings shall persist across sessions on-device, and (Stage 2+) sync to the profile for identified players. | 0/2 | H | PN-BP-001 §6 Settings Engine |
| FR-SET-005 | Per-game settings offered on a game's configuration screen shall be honored by that game's runtime behavior (e.g., timer length, rounds). | 0 | C | Audit B3 (Charades ignores timer/rounds) |
| FR-SET-006 | A "reset all data" action shall exist, shall require explicit confirmation, and shall restore first-launch state. | 0 | M | Existing behavior preserved |

## 7. PWA Installation & Updates (PWA)

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-PWA-001 | The app shall be installable as a PWA on supported browsers, with platform-appropriate install guidance (native prompt where supported; step-by-step instructions on iOS Safari). | 0 | C | PN-KB-007 §1; existing behavior preserved |
| FR-PWA-002 | Install prompting shall be dismissible, shall respect a dismissal cool-down of at least 7 days, and shall never block access to gameplay. | 0 | C | VO-01; existing behavior preserved |
| FR-PWA-003 | After first successful load, the complete core experience (all games, all bundled content) shall be available offline. | 0 | C | VO-02, PN-GOV-001 §3.2 |
| FR-PWA-004 | App updates shall be user-prompted, not forced mid-session; applying an update shall never destroy an in-progress game without explicit user confirmation. | 0 | C | PN-GOV-018 §3 |
| FR-PWA-005 | The app shall communicate offline/online status transitions unobtrusively and shall confirm that offline play remains available. | 0 | H | PN-KB-003 §8; existing behavior preserved |
| FR-PWA-006 | The installed app shall function across the full supported browser/OS matrix defined in NFR-COMP (PRS-005). | 0 | C | PN-GOV-004 §3 |

## 8. Notifications (NTF)

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-NTF-001 | All notifications shall be opt-in per category; no notification category shall default to enabled. | 2 | C | PN-BP-001 §4 Notifications, §14 Risk 2 |
| FR-NTF-002 | Notification categories shall be limited to events serving group play or explicit player commitments (room invitations, tournament match scheduling, friend game invitations); solo-re-engagement notifications shall not exist. | 2 | C | OOS-07, PN-KB-002 §2 |
| FR-NTF-003 | Every notification shall be individually actionable to disable its category from the notification itself or one tap away. | 2 | H | PN-BP-001 §14 Risk 2 |
| FR-NTF-004 | In-app notices (update available, back online) shall not interrupt active gameplay input. | 0 | H | PN-KB-008 §2 |

## 9. Safety & Content Gating (SAF)

The most safety-critical section of this library. Direct repair of RISK-001 and permanent codification of PN-GOV-019 §1.

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-SAF-001 | Every game rated 18+ shall be reachable only through a functioning consent flow; no navigation path (including deep links, history navigation, and app-refresh restoration) shall bypass it. | 0 | C | RISK-001, PN-GOV-019 §1 (VO-04) |
| FR-SAF-002 | The consent flow for the highest-intensity content shall include: a group-level warning acknowledgment, and per-player individual confirmation before play begins. | 0 | C | RISK-001 (restoring the built double-layer design); PN-KB-004 §2 The Skeptic |
| FR-SAF-003 | A configurable safe word shall be established before adult-content gameplay begins and shall remain accessible on-screen at all times during it. | 0 | C | Existing design preserved; PN-KB-001 §5 |
| FR-SAF-004 | Every prompt/dare in any game shall be individually skippable without penalty beyond the game's stated scoring rules, and adult-content games shall additionally provide a no-questions-asked skip. | 0 | C | PN-KB-004 §2 The Skeptic |
| FR-SAF-005 | Consent state shall not persist in a way that allows a later session to reach 18+ content without re-confirmation (exact re-confirmation window: Game Design Specification decision, but the default until specified is per-session re-confirmation). | 0 | C | PN-GOV-019 §1 |
| FR-SAF-006 | Changes to any behavior specified in FR-SAF-001..005 shall follow the elevated review path (Tier 3 + explicit sign-off) regardless of change size. | All | C | PN-GOV-019 §1, PN-GOV-015 §2 |
| FR-SAF-007 | Automated tests shall verify FR-SAF-001 (no bypass path) and shall run before every production deployment. | 0/1 | C | PN-GOV-017 §1, PN-GOV-011 |

## 10. Synchronization (SYN)

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-SYN-001 | Local device state shall be fully functional without synchronization; sync shall exist only as an additive capability for identified players. | 2 | C | PN-BP-001 §9 |
| FR-SYN-002 | For identified players, profile, settings, Party Points, and achievements shall sync across devices; conflicts shall resolve without silent data loss (surfacing the conflict where automatic resolution is not safe). | 2 | H | PN-BP-001 §9 |
| FR-SYN-003 | Sync failure shall degrade gracefully: play continues locally, sync retries in background, and the player is informed only if action is needed. | 2 | H | PN-KB-007 §5 |
| FR-SYN-004 | Server-authoritative values (Party Points, tournament results) shall never be overwritten by client-side state during sync; the server value wins, always. | 3 | C | PN-GOV-001 §3.5 |

## 11. Administration (ADM)

Behavioral level only — the Admin Platform Specification (PN-BP-001 §15) owns the detail.

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-ADM-001 | An administrative capability shall exist, separate from the player-facing app, through which authorized operators manage content publication, live-ops scheduling, and moderation oversight. | 4 | C | PN-BP-001 §4 Admin, §7 Administrator |
| FR-ADM-002 | Administrative access shall be role-scoped: Administrator, Moderator, and Support roles shall have distinct, minimal permission sets per the separation defined in PN-BP-001 §7. | 4 | C | PN-BP-001 §7 |
| FR-ADM-003 | Every administrative action affecting players or content shall be logged with actor, action, target, and timestamp. | 4 | C | PN-GOV-019 §5 posture extended |
| FR-ADM-004 | Administrators shall be able to disable a specific game module or content pack platform-wide without a code deployment. | 4 | H | PN-BP-001 §5 Ops cross-cutting |
| FR-ADM-005 | No administrative tool shall be able to weaken or bypass the consent-gating behavior in §9; safety rules are not operator-configurable. | 4 | C | PN-GOV-019 §1, PN-BP-001 §7 Moderator limits |
| FR-ADM-006 | Support staff shall have read access to a player's profile, Party Points, and tournament records sufficient to resolve disputes, and shall not have content-editing or moderation-action rights. | 3+ | H | PN-BP-001 §7 Support |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial catalog under Directive 005. 46 requirements across 10 domains. |
