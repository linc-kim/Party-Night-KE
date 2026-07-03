| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-017 | Party Points Integration Rules | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** How a game integrates with Party Points — the rules a game follows to award/relate to the platform currency. Stage 3. The *economy* (rates, spend) belongs to the future Game Economy Specification (PN-BP-001 §15); this is the integration contract only.

**Related docs:** PRS-014 §1 (PP requirements), PN-KB-005 §8, PN-GOV-001 §3.5, GDS-006 E-08.

---

## Mandatory Party Points Integration Rules

| ID | Rule | Source |
|---|---|---|
| PP-01 | Party Points are computed, stored, and adjusted server-authoritatively; a game never trusts a client-reported point value. | PRS FR-PP-001, PN-GOV-001 §3.5 |
| PP-02 | Party Points accrue only in online/competitive contexts for identified players; offline/casual play neither earns nor is penalized for lacking them. | PRS FR-PP-003, GDS-010 OFF-05 |
| PP-03 | No game grants purchasable competitive advantage via Party Points (no pay-to-win). | PRS FR-PP-002 |
| PP-04 | A game's Party Points integration is casual-safe: opting out of competitive means no points pressure (PN-KB-004 §4). | GDS-012 CMP-01 |
| PP-05 | Earn/spend rates are defined by the Game Economy Specification, not by the game spec; a game spec references, never invents, the economy. | PN-BP-001 §15, PRS FR-PP-004 |
| PP-06 | Party Points integration reinforces *playing together* (group games completed, good sportsmanship), not solo grinding. | PN-KB-005 §6, OOS-07 |

## A Game May Opt Out Entirely

Most casual/offline games will have **no** Party Points integration, and that is the default, correct state. A game declares its integration (or explicit non-integration) in GDS-002 §7.7. Integration is the exception (competitive Stage-3 games), not the norm.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial Party Points integration rules under Directive 006. |
