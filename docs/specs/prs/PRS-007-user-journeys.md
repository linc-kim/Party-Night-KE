| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-007 | User Journeys | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Define end-to-end journeys and identify the interaction points each traverses, so requirements can be validated against real flows rather than in isolation.

**Related docs:** PN-BP-001 §7 (journey source model), PRS-006 (personas), PRS-004/009-017 (requirements the journeys exercise).

**Note:** These journeys elaborate PN-BP-001 §7 at requirement-interaction granularity. Each step cites the requirement families it touches. Journeys are not UX designs — no screen layouts, no visual flows (that is GDS/Design System territory).

---

## 1. Guest Play Journey (PER-GUEST, Stage 0 — the only fully live journey today)

`open app → [ONB] catalog → pick game → [GST] add players → [SET] configure → [SAF] consent (if 18+) → [OFF] play → scoreboard → replay or exit`

Interaction points & requirements:
1. **App open** → FR-ONB-001/003 (catalog first, no gate), NFR-PERF-003 (≤10s / instant offline).
2. **Pick game** → FR-ONB-005 (registry-sourced metadata), FR-ONB-006 (18+ marked).
3. **Add players** → FR-GST-002 (2–20, per-game range), FR-GST-003 (recovery).
4. **Configure** → FR-SET-005 (settings honored at runtime).
5. **Consent gate (18+ only)** → FR-SAF-001/002/003 (unbypassable flow, per-player confirm, safe word).
6. **Play** → FR-GST-001 (fully offline), FR-SAF-004 (skippable), NFR-OFF-003 (no interruption).
7. **Scoreboard → replay/exit** → NFR-REL-002 (always a path home).

## 2. Registered / Returning Identified Player Journey (PER-IDENT, Stage 2+)

`open app → catalog (unchanged Guest surface) → [ACC] optional sign-in → [SYN] profile/settings/points restored → [additive] continuation surface (invites, live events, friends) → play (offline or online)`

Interaction points:
1. **Catalog** → FR-ACC-006 (auth never gates launch), FR-GST-004 (guest mode never inferior).
2. **Sign-in** → FR-ACC-001/003/004 (optional, minimal data, cross-device).
3. **Restore** → FR-SYN-002 (sync without silent loss), FR-SYN-004 (server value wins).
4. **Continuation surface** → FR-NTF-002 (only group/commitment events), FR-PRF-002 (no stranger browsing).

## 3. Host Journey (PER-HOST, all stages)

`create session (local or online room) → configure game → manage consent → run the game → handle interruptions → end/restart`

Interaction points:
1. **Create session** → FR-GST-002 (local) / FR-ROM-* (online room, PRS-012).
2. **Manage consent** → FR-SAF-002 (host initiates group-level acknowledgment).
3. **Run/interrupt/recover** → NFR-REL-001/002 (error containment, always recoverable), FR-PWA-004 (update never destroys in-progress game without confirm).

## 4. Competitive & Tournament Journeys (PER-COMP / PER-TOUR, Stage 3)

`opt into competitive mode → server-authoritative scoring → [TRN] register for tournament → [MM] placed in bracket → play scheduled matches → results + rewards`

Interaction points → FR-TRN-*, FR-MM-*, FR-PP-*, FR-ACH-* (PRS-012, PRS-014); NFR-SEC-003 (server authority), FR-PRF-005 (no shaming in results).

## 5. Operator Journeys (Stage 3–4)

- **Moderator (ROLE-MOD):** review conduct reports → act per community rules → escalate safety matters, which they cannot themselves override → FR-ADM-002/005.
- **Administrator (ROLE-ADMIN):** publish content → schedule live-ops → monitor health → disable a module/pack without deploy → FR-ADM-001/003/004.
- **Support (ROLE-SUP):** read player records → resolve dispute → cannot edit content or take moderation actions → FR-ADM-006.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial journeys under Directive 005. |
