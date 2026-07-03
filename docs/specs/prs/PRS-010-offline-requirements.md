| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-010 | Offline Requirements | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Functional requirements (code `OFF`) for offline gameplay — the permanent foundation. These specify *behavior* of the offline experience; the measurable resilience envelope is in PRS-005 §10 (NFR-OFF), cross-referenced, not duplicated.

**Related docs:** PN-GOV-001 §3.2, PN-KB-003 §8, PN-BP-001 §9, PRS-005 §10.

---

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-OFF-001 | Every core game shall run to completion — setup, play, scoring, scoreboard, replay — with zero network connectivity. | 0 | C | PN-GOV-001 §3.2, VO-02 |
| FR-OFF-002 | All bundled game content (decks, word lists, questions) shall be available offline after first load. | 0 | C | NFR-OFF-001 |
| FR-OFF-003 | The offline experience shall be the designed-first experience, not a degraded fallback; no offline game shall present itself as a limited version of an online counterpart. | 0 | C | PN-KB-003 §8, PN-BP-001 §9 |
| FR-OFF-004 | Session state (players, current game position, scores) shall persist locally across accidental refresh/close during offline play. | 0 | H | FR-GST-003 |
| FR-OFF-005 | Local scoring and leaderboard computation shall be fully client-side for offline/local play (this is the one context where client authority is correct, by design). | 0 | C | PN-BP-001 §9 (offline is client-authoritative; only online-of-value is server-authoritative) |
| FR-OFF-006 | Offline play shall never require, prompt for, or benefit from an account; account features shall be entirely absent from the offline path, not disabled-and-visible. | 0/2 | C | PN-KB-001 §5, FR-GST-004 |
| FR-OFF-007 | Content earned or downloaded for offline use shall remain usable offline permanently, including after any originating event ends. | 4 | C | NFR-OFF-002, PN-KB-009 §7 |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial offline requirements under Directive 005. |
