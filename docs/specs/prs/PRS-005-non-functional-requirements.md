| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-005 | Non-Functional Requirements | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The measurable non-functional envelope every part of the platform must satisfy — performance, responsiveness, reliability, scalability, accessibility, usability, maintainability, portability, security, offline resilience, and browser compatibility. Each requirement is stated so it can be verified later (PRS-018).

**Related docs:** PN-GOV-004 §3 (non-functional baselines — authoritative source for several figures here), PN-GOV-016..019 (testing/deployment/security governance), PN-KB-003 §7, PN-KB-007, PN-KB-008.

**Note on figures:** Where PN-GOV-004 §3 already sets a baseline number, this document restates it as a testable requirement and cites it — it does not invent competing figures. Where no governed figure exists, a concrete target is proposed here and flagged as **[PRS-set]** so a reviewer knows it originated in this library and can challenge it.

---

## 1. Performance (NFR-PERF)

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| NFR-PERF-001 | Lighthouse Performance (mobile profile) shall be ≥ 90 for the app shell and home surface. | 0 | C | PN-GOV-004 §3 |
| NFR-PERF-002 | Initial JavaScript payload per route shall be ≤ 250 KB gzipped after code-splitting. | 1 | C | PN-GOV-004 §3 (current single ~498 KB bundle tracked as DEBT-010) |
| NFR-PERF-003 | A returning player shall reach an interactive game catalog within ≤ 10 seconds of app open on a mid-tier device over the target market's typical mobile network, and instantly when launched offline from cache. | 0 | C | VO-01, PN-KB-003 §7 |
| NFR-PERF-004 | Time from tapping a game to its first interactive screen shall be ≤ 1 second on a mid-tier device once the app is loaded. | 0 | H | PN-KB-003 §7 **[PRS-set]** |
| NFR-PERF-005 | Timer-driven games shall maintain countdown accuracy within ±100 ms of wall-clock per second and shall not drop animation frames on the countdown display on supported devices. | 0 | H | PN-KB-008 §2 **[PRS-set]** |

## 2. Responsiveness & Micro-Interaction (NFR-RESP)

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| NFR-RESP-001 | Every interactive control shall produce a perceptible visual or haptic response within 100 ms of user input. | 0 | C | PN-KB-008 §7 |
| NFR-RESP-002 | The UI shall render correctly and remain fully operable across viewport widths from 320 px through ≥ 1920 px, in both portrait and landscape where the game supports landscape. | 0 | C | PN-GOV-004 §3, PN-KB-008 §1 |
| NFR-RESP-003 | Primary in-game actions shall be reachable within comfortable one-handed thumb range on phone viewports. | 0 | H | PN-KB-008 §3 |
| NFR-RESP-004 | Layouts shall respect device safe areas (notch, dynamic island, home indicator) on all supported devices. | 0 | C | Existing behavior; PN-KB-008 §1 |

## 3. Reliability (NFR-REL)

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| NFR-REL-001 | A render error in any single game module shall not crash the entire app; a top-level error boundary shall contain the failure and offer recovery to the home surface. | 0/1 | C | PN-GOV-005 §9 (no error boundaries exist today) |
| NFR-REL-002 | No supported user action shall place a game in an unrecoverable state with no path back to the home surface. | 0 | C | The Host persona (PN-KB-004 §2) |
| NFR-REL-003 | Online session interruptions (Stage 2+) shall attempt automatic reconnection and shall preserve or gracefully resolve room state rather than silently dropping the player. | 2 | H | PN-KB-007 §5 |
| NFR-REL-004 | Server-authoritative state (Stage 3+) shall be durable such that a Party Points or tournament result, once confirmed, survives server restarts and client disconnection. | 3 | C | PN-GOV-001 §3.5 |

## 4. Scalability (NFR-SCALE)

Capability-level only; infrastructure figures are TAS territory (PN-BP-001 §11).

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| NFR-SCALE-001 | The content catalog shall scale to a substantially larger number of games and content packs without requiring changes outside a new module's own files and the single registry entry. | 1 | C | VO-05, PN-GOV-004 §1 |
| NFR-SCALE-002 | Online services (Stage 2+) shall be designed to scale horizontally with concurrent rooms/players; the specific capacity model is deferred to the TAS. | 2 | H | PN-BP-001 §11 |
| NFR-SCALE-003 | Adding a new supported language/market content pack shall not require re-architecting existing content delivery. | 5 | M | PN-KB-009 §3 |

## 5. Accessibility (NFR-A11Y)

Cross-references PRS-016 (functional accessibility requirements); this section holds the measurable conformance bar.

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| NFR-A11Y-001 | The app shall meet WCAG 2.1 AA. | 0 | C | PN-GOV-004 §3 |
| NFR-A11Y-002 | Color shall never be the sole carrier of any gameplay-relevant state (turn, team, intensity, correct/incorrect); a redundant non-color signal shall always be present. | 0 | C | PN-KB-008 §4, PN-GOV-004 §3 |
| NFR-A11Y-003 | All interactive elements shall have a programmatically determinable accessible name. | 0 | C | PN-GOV-004 §3 |
| NFR-A11Y-004 | Text presented for reading at a distance (e.g., charades words) shall meet or exceed a legibility target verified on a phone screen at ~1 m. | 0 | H | PN-KB-008 §4 **[PRS-set]** |
| NFR-A11Y-005 | Audio and haptic cues shall always be paired with a visual equivalent; no information shall be conveyed by sound or haptics alone. | 0 | C | PN-KB-008 §5 |

## 6. Usability (NFR-USE)

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| NFR-USE-001 | A first-time player joining a game already in progress shall be able to understand the current game state without external explanation. | 0 | C | PN-KB-003 §3, PN-KB-004 §2 The Newcomer |
| NFR-USE-002 | The app shall be operable under its real conditions of use: dim lighting, one-handed operation, and hand-to-hand device passing. | 0 | C | PN-KB-002 §6, PN-KB-008 §3 |
| NFR-USE-003 | Destructive or irreversible in-game actions (end game, reset data, leave adult-content session) shall require explicit confirmation. | 0 | H | Existing behavior; PN-KB-004 §2 |

## 7. Maintainability (NFR-MAINT)

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| NFR-MAINT-001 | Each concept (game registry, routes, settings schema, design tokens) shall have exactly one authoritative definition. | 1 | C | PN-GOV-004 §1.2 |
| NFR-MAINT-002 | A game module shall not import another game module's internals. | 1 | C | PN-GOV-004 §1.1, PN-GOV-013 §3 |
| NFR-MAINT-003 | New code shall be TypeScript; substantially reworked files shall be migrated per the incremental policy. | 1 | H | PN-GOV-005 §1, DEC-0002 |
| NFR-MAINT-004 | Lint and typecheck tooling shall exist, be configured, and pass in CI. | 0/1 | C | PN-GOV-005 §2 (currently reference non-existent tooling — audit) |
| NFR-MAINT-005 | Pure logic (reducers, deck builders, scoring) shall be structured to be unit-testable without a browser environment. | 1 | C | PN-GOV-017 §3 |

## 8. Portability (NFR-PORT)

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| NFR-PORT-001 | The platform shall run as a single web codebase across Android, iOS, tablets, Windows, macOS, Linux, and modern desktop browsers, with no native-app fork. | 0 | C | PN-GOV-001 §3.1, PN-KB-007 §1 |
| NFR-PORT-002 | Device-capability differences (motion sensors, install prompts, haptics) shall be feature-detected and degrade gracefully, never browser-sniffed. | 0 | C | PN-KB-007 §5 |

## 9. Security (NFR-SEC)

Behavioral/measurable security bars; PN-GOV-019 remains the governing policy and PRS does not restate its full content.

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| NFR-SEC-001 | No secrets, tokens, or credentials shall be present in client-shipped code. | All | C | PN-GOV-019, PN-GOV-005 §9 |
| NFR-SEC-002 | The platform shall carry no dependency with a known unpatched high/critical vulnerability at deploy time. | All | C | PN-GOV-019 §2, PN-GOV-004 §4 |
| NFR-SEC-003 | Party Points, tournament outcomes, and matchmaking results shall be computed and validated server-side; client-reported values shall never be trusted for these. | 3 | C | PN-GOV-001 §3.5 |
| NFR-SEC-004 | User-generated content (display names, any future UGC) shall be sanitized before storage and before display to other users. | 2 | C | PN-GOV-019 §4 |
| NFR-SEC-005 | Real-time connections (Stage 2+) shall be authenticated and scoped to the room/session they belong to; room-scoped state shall not broadcast to unrelated clients. | 2 | C | PN-GOV-019 §5 |
| NFR-SEC-006 | The privacy commitment ("no data collected") shall hold until formally revised; any change shall update user-facing copy in the same release (see PRS-017). | All | C | PN-GOV-019 §3 |

## 10. Offline Resilience (NFR-OFF)

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| NFR-OFF-001 | After first successful load, the entire core experience shall function with zero network connectivity, indefinitely. | 0 | C | PN-GOV-001 §3.2, VO-02 |
| NFR-OFF-002 | Offline-marked content, once on-device, shall remain functional after any live-ops event window closes and shall never be remotely revoked from a device that holds it. | 4 | C | PN-KB-009 §7, PN-BP-001 §9 |
| NFR-OFF-003 | Loss of connectivity during play shall never interrupt an offline-capable game in progress. | 0 | C | PN-KB-003 §8 |
| NFR-OFF-004 | The app shall not depend on any third-party CDN being reachable for core offline function (repairs the audit's redundant Google-Fonts-CDN dependency, DEBT-011). | 0/1 | H | Audit DEBT-011; NFR-OFF-001 |

## 11. Browser Compatibility (NFR-COMP)

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| NFR-COMP-001 | The app shall function on the latest 2 versions of Chrome, Safari, Firefox, and Edge (mobile and desktop) and on iOS Safari 14+. | 0 | C | PN-GOV-004 §3 |
| NFR-COMP-002 | Where a browser lacks PWA install support (e.g., some Firefox contexts), core play and offline caching shall still function to the extent the browser allows, degrading gracefully. | 0 | H | PN-KB-007 §5; existing behavior |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial NFR catalog under Directive 005. 40 requirements across 11 quality attributes. |
