| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-019 | Administrative Economy Controls | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The behavioral definition of every economy control authorized administrators must be able to operate **at runtime, with no deployment**. These are the levers that make the economy configurable rather than code-bound. **Many of these are new Admin Dashboard capabilities beyond current PRS/Blueprint — flagged in GES-000.**

**Related docs:** PRS FR-ADM-001..006 (existing admin requirements), PN-BP-001 §4/§7 (Admin), GES-014/018 (policies/levers), GES-017 (enforcement).

---

## 1. Required Admin Economy Controls (behavior)

All operate at runtime without deployment (Directive 007 mandate, extends FR-ADM-004):

| ID | Control | Behavior |
|---|---|---|
| ADM-E01 | **Pricing/access policies** | Create/edit/activate commerce policies (GES-014); no price hardcoded in code. |
| ADM-E02 | **Paywall enable/disable** | Master toggle to run fully free or with any access model (CP-03). |
| ADM-E03 | **Access duration** | Set validity windows for passes/entitlements (GES-013). |
| ADM-E04 | **Promotional periods** | Start/stop/schedule campaigns (GES-015). |
| ADM-E05 | **Featured content** | Choose which content/games are featured/highlighted. |
| ADM-E06 | **Reward multipliers** | Apply time-bounded reward multipliers (bounded by balancing, GES-018). |
| ADM-E07 | **XP multipliers** | (If XP exists, OD-15) time-bounded XP multipliers. |
| ADM-E08 | **Season activation / reset** | Activate a season; reset the active track (never wiping earned rewards, SEA-02). |
| ADM-E09 | **Tournament rewards** | Configure tournament reward tables (GES-010). |
| ADM-E10 | **Manual Party Point adjustments** | Grant/deduct/correct PP with mandatory reason (GES-002 §7). |
| ADM-E11 | **Manual entitlement grants** | Grant/revoke entitlements (comp, support, beta) (GES-013). |
| ADM-E12 | **Refunds** | Reverse a commerce grant and its entitlement per policy (behavioral — payment mechanics are TAS/payment-integration, out of scope). |
| ADM-E13 | **Compensation** | Grant PP/entitlements to make players whole after an incident. |
| ADM-E14 | **Bonus events** | Trigger platform-wide bonus reward periods. |
| ADM-E15 | **Emergency economy controls** | Freeze earning/spending, pause a broken reward source, or roll back an exploited grant during an incident. |

## 2. Governance of Admin Power

| ID | Rule |
|---|---|
| ADM-E16 | Every economy admin action is logged (actor, action, target, before/after, reason, timestamp) — FR-ADM-003, GES-017 AB-11. |
| ADM-E17 | No admin control can weaken the offline-free firewall (ENT-06) or introduce pay-to-win (structural bans hold above admin power). |
| ADM-E18 | Sensitive/high-impact actions (mass grants, emergency controls, self-affecting grants) require elevated authorization and cannot be performed silently by a single actor without a record (anti-insider-abuse, AB-11). |
| ADM-E19 | Admin controls never touch offline/casual play — there is no economy there to control (GES-001 §2.1). |
| ADM-E20 | Role separation holds: Support has read access for disputes but not economy-mutation rights beyond defined compensation flows; only ADMIN-tier operates the levers (PN-BP-001 §7, FR-ADM-006). |

## 3. Capability Flag

Controls ADM-E01..E15 substantially **exceed the current PRS admin requirements (FR-ADM-001..006)** and the Blueprint's Admin capability sketch (PN-BP-001 §4). They define a full economy-operations console. **Flagged in GES-000 as requiring the future Admin Platform Specification and likely new PRS admin requirements** before build. This document specifies the *behavior* those admin capabilities must provide.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial administrative economy controls under Directive 007; flagged as new Admin Dashboard capability set. |
