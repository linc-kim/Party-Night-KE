| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-011 | Reward Distribution Rules | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The universal rules for *how* any reward (PP, XP, cosmetic, entitlement) is granted — the integrity contract every reward source obeys, so rewards can't be duplicated, forged, or farmed.

**Related docs:** GES-002/003/004/005/010 (reward sources), GES-017 (anti-abuse), PN-GOV-001 §3.5, GES-019.

---

## 1. Distribution Integrity Rules

| ID | Rule |
|---|---|
| RD-01 | Every reward grant is server-authoritative and idempotent — a given achievement/placement grants its reward exactly once; retries/duplicated requests never double-grant (anti-duplication, GES-017). |
| RD-02 | Rewards are granted only from *validated, completed* legitimate play; abandoned/forfeited/fraudulent sessions grant reduced or no reward (GES-010, GES-017). |
| RD-03 | Every reward grant is logged (recipient, reward, source, timestamp) for audit, dispute resolution (Support role, PN-BP-001 §7), and abuse detection. |
| RD-04 | Reward amounts/rates are read from current policy at grant time (GES-014/019), never hardcoded — changing a rate changes future grants without code changes. |
| RD-05 | A reward grant that would violate a cap (PP-06) is clamped, not silently dropped or allowed to overflow. |
| RD-06 | Reversals (DQ, fraud correction, refund-linked) are server-side, logged, and applied consistently (never leaving a player with an un-earned advantage). |
| RD-07 | No reward distribution ever occurs in offline/casual play — distribution is a Stage-3, online, identified-player operation only (GES-001 §2.1). |

## 2. Grant Timing

Rewards are granted at defined, verifiable moments (match completion, tournament finalization, achievement unlock) — never speculatively mid-play where a disconnect could double-grant or a client could claim an unearned reward. The `Rewards` lifecycle state (GDS-003) is where distribution happens for online/competitive matches.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial reward distribution rules under Directive 007. |
