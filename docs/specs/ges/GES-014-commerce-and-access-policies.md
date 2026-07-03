| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-014 | Commerce & Access Policies | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The configurable **policy layer** that decides *how entitlements (GES-013) get granted* — free, passes, promotions, regional, invite-only, etc. This is where "the business model" lives, expressed as admin-configurable policy so it can change without code. **No prices, no assumed model, no payment integration** — behavior only.

**Related docs:** GES-013 (entitlements this grants), GES-019 (admin controls), OD-1 (business model — owner-decided), PN-KB-005 §5, PN-BP-001 §9/§10.

---

## 1. The Policy Principle

A **commerce/access policy** is an admin-configured rule that maps *conditions* to *entitlement grants*. The platform ships with a policy engine that can express many models; *which* model is active is a runtime configuration (GES-019) and a Project-Owner business decision (OD-1) — never a hardcoded assumption. This document forbids assuming subscriptions, one-time purchases, or any specific price (Directive 007 mandate).

## 2. Policy Types the Engine Shall Support

Each is a *shape* of access rule the engine can express; none is assumed to be "the" model:

| Policy | Behavior |
|---|---|
| **Free access** | An entitlement is granted to everyone unconditionally (the default for the offline core, ENT-05, and for any capability the owner chooses to keep free). |
| **Time-limited passes** | An entitlement with a validity window — one-day, weekly, monthly, or arbitrary duration (GES-013 validity). Duration is policy, not hardcoded. |
| **Lifetime access** | A permanent entitlement grant. |
| **Promotional campaigns** | Conditional grants during a window (GES-015). |
| **Country/region-specific policy** | Different access/entitlement rules by region (GES-013 Regional). Supports region-appropriate models without code branches. |
| **Discount periods** | A campaign that alters whatever cost policy is active for a window (GES-015) — expressed without this doc knowing the cost's units. |
| **Beta access** | Entitlement granted to a beta cohort. |
| **Invite-only access** | Entitlement granted upon a valid invite (ties to referrals, GES-016). |
| **Feature-specific access** | Entitlement scoped to one feature/pack rather than all. |
| **Group promotions** | Grants triggered by group activity (e.g., "a group of 5 completing X unlocks Y for all") — group-oriented, aligns with GES-001. |
| **Referral unlocks** | Entitlements granted through the referral system (GES-016). |

## 3. Rules

| ID | Rule |
|---|---|
| CP-01 | All policies are admin-configurable at runtime with no deployment (GES-019, FR-ADM). |
| CP-02 | No price, currency amount, or business model is hardcoded anywhere; where a policy involves cost, the cost is a configurable value the game logic never reads (only the resulting entitlement matters, GES-013). |
| CP-03 | A "paywall enabled/disabled" master policy exists — the platform can run fully free (paywall off) or with any access model (paywall on) purely by configuration (GES-019). |
| CP-04 | No policy can gate a capability that is free/offline today (ENT-06 firewall) — the policy engine is structurally prevented from putting the free core behind access. |
| CP-05 | Policy changes are logged (actor/change/timestamp) and take effect without disrupting in-progress sessions (GES-019). |
| CP-06 | Regional policy never degrades the free offline core in any region — regional differentiation applies only to additive capabilities (PN-BP-001 §9). |

## 4. What This Document Deliberately Does NOT Decide

- **Whether Party Night is free, freemium, or paid** — that is OD-1, a Project-Owner business decision.
- **Any actual price or currency** — hardcoding forbidden (CP-02).
- **Payment provider / integration** — that is Technical Architecture + a future payment integration, explicitly out of scope (Directive 007).

The GES delivers the *machinery* to express any of these; the *choice* remains the owner's, made as configuration, changeable anytime.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial commerce & access policy engine under Directive 007; no prices/model hardcoded, by mandate. |
