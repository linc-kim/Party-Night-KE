| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-015 | Promotions & Campaigns | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The rules for time-bounded promotional campaigns that grant entitlements or rewards. Admin-configurable, no hardcoded values.

**Related docs:** GES-013 (entitlements granted), GES-014 (policy engine), GES-019 (admin controls), GES-017 (abuse), GES-020 (effectiveness metrics).

---

## 1. Rules

| ID | Rule |
|---|---|
| PROMO-01 | A campaign is an admin-defined, time-bounded rule granting entitlements/rewards under stated conditions (GES-014), configured at runtime without deployment (GES-019). |
| PROMO-02 | Campaign values (grant type, duration, any cost change) are policy, never hardcoded (CP-02). |
| PROMO-03 | A campaign can never gate/degrade a free/offline capability (ENT-06 firewall); campaigns only *add* access/reward. |
| PROMO-04 | Campaign grants are subject to anti-abuse (GES-017) — e.g., multi-account farming of a promo is detected and blocked. |
| PROMO-05 | Campaign effectiveness is measured with economy metrics only (GES-020), respecting the privacy commitment (PN-GOV-019 §3). |
| PROMO-06 | Group/community-oriented promotions are preferred over solo-acquisition ones, consistent with the platform's group-first stance (GES-001, PN-KB-002 §2). |
| PROMO-07 | Every campaign start/stop/change is logged (GES-019). |

## 2. Design Intent

Promotions exist to celebrate moments (a cultural holiday, a milestone, a new content pack) and to welcome groups — not to run manipulative urgency/FOMO loops. A promotion that pressures individuals with countdown-driven anxiety to spend or return alone is against the platform's spirit (PN-KB-002 §2). Prefer generous, group-welcoming campaigns ("this weekend, multiplayer is open to everyone").

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial promotions & campaigns spec under Directive 007. |
