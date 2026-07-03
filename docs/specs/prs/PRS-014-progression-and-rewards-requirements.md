| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-014 | Progression & Rewards Requirements | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Functional requirements for Party Points (`PP`) and achievements/rewards (`ACH`). All Stage 3. Economy detail (earn/spend rates, tournament economy) is deferred to the future Game Economy Specification (PN-BP-001 §15); this document specifies *behavioral rules and constraints* only.

**Related docs:** PN-KB-005 §6-8 (reward/tournament/Party Points philosophy), PN-BP-001 §4/§6, PN-GOV-001 §3.5.

---

## 1. Party Points (PP) — Stage 3

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-PP-001 | Party Points shall be computed, stored, and adjusted server-authoritatively; no client-reported point value shall be trusted. | 3 | C | PN-GOV-001 §3.5, PN-KB-005 §8, NFR-SEC-003 |
| FR-PP-002 | Party Points shall never confer competitive advantage that can be purchased (no pay-to-win); their value shall be cosmetic, recognition, and tournament-seeding oriented. | 3 | C | PN-KB-005 §8 |
| FR-PP-003 | Party Points shall accrue only for identified players and only from online/competitive contexts; offline guest play shall neither require nor be penalized for lacking them. | 3 | C | FR-OFF-006, PN-BP-001 §9 |
| FR-PP-004 | The specific earn and spend model shall be defined by the Game Economy Specification before Party Points implementation begins; this library defines only the constraints above. | 3 | C | PN-BP-001 §15, OD-1/OD-6 |

## 2. Achievements & Rewards (ACH) — Stage 3

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-ACH-001 | Rewards shall reinforce social/group play; the platform shall not implement rewards for solo-engagement patterns (e.g., solo daily-open streaks). | 3 | C | PN-KB-005 §6, OOS-07, PN-KB-002 §2 |
| FR-ACH-002 | Achievement state tied to Party Points or competitive results shall be server-authoritative. | 3 | C | PN-GOV-001 §3.5 |
| FR-ACH-003 | Achievements shall be earnable through the acts of playing together (completing group games, good sportsmanship, reliable hosting), consistent with the reputation posture in PN-KB-006 §5. | 3 | H | PN-KB-005 §6, PN-KB-006 §5 |
| FR-ACH-004 | No achievement or reward shall create pressure that makes casual, opt-out play feel scored or ranked against the player's will. | 3 | C | PN-KB-004 §4, FR-TRN-001 |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial progression & rewards requirements under Directive 005. |
