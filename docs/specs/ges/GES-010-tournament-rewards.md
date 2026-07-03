| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-010 | Tournament Rewards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The economy rules for tournaments — entry, rewards, participation vs. winner rewards, and the handling of ties, abandonment, and disqualification. Complements GDS-013 (tournament design standards).

**Related docs:** GDS-013, PN-KB-005 §7, PN-BP-001 §14 Risk 4 (prize/legal), OD-6, GES-002 (PP), GES-017 (anti-abuse).

---

## 1. Entry

| ID | Rule |
|---|---|
| TR-01 | Tournament entry requirements are configurable policy (free / PP-cost / entitlement-gated — GES-013/014), never a hardcoded price or a real-money gate on the free core. |
| TR-02 | Entry never requires purchasing a competitive advantage (no pay-to-win, PRS FR-PP-002). |
| TR-03 | Casual play of the same game is always available with no tournament entry (GDS-013 TRN-01). |

## 2. Rewards

| ID | Rule |
|---|---|
| TR-04 | Tournament rewards favor cultural cachet, bragging rights, and cosmetic recognition (titles/badges, GES-005); real-money/physical prizes are **not** implemented until the prize-posture + legal decision (OD-6) is resolved (PRS FR-TRN-004, PN-BP-001 §14 Risk 4). |
| TR-05 | **Participation rewards** exist so entering is never purely punishing — every legitimate participant receives a modest reward regardless of placement (encourages entry, softens loss, PN-KB-006 §5). |
| TR-06 | **Winner rewards** are larger cosmetic/PP recognition, but never a functional advantage in future play. |
| TR-07 | Reward amounts, structures, and multipliers are configurable policy (GES-019), never hardcoded. |
| TR-08 | Result/reward surfaces never shame losers or eliminated players (GDS-013 TRN-04, PN-KB-006 §5). |

## 3. Edge Cases

| ID | Rule |
|---|---|
| TR-09 | **Ties** are resolved by a stated, server-authoritative tiebreak; tied players may share placement rewards per policy (never an unhandled state, GDS-002 §3.3). |
| TR-10 | **Abandonment** (a player leaves mid-tournament) forfeits that player's advancement per policy; remaining players are not penalized. Intentional abandonment to manipulate outcomes is an abuse vector (GES-017). |
| TR-11 | **Disqualification** (cheating/collusion, GES-017) forfeits rewards and may reverse already-granted rewards server-side; DQ decisions are logged (FR-ADM-003). |
| TR-12 | Reduced/zero rewards for abandoned or forfeited participation (blunts farming, GES-017). |

## 4. Seasonal & Special-Event Tournaments

Seasonal tournaments (GES-009) and special events use the same rules with admin-configured reward tables and windows (GES-019). Special-event reward inflation is bounded by balancing policy (GES-018) so events don't devalue the base economy.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial tournament rewards spec under Directive 007. |
