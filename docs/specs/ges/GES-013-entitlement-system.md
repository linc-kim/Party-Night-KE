| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-013 | Entitlement System | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The **canonical access model** for the entire platform. Party Night never asks "did the player pay?" — it asks "**what entitlements does this player currently possess?**" This document defines that model. It is the single most important document in this library because it decouples access from money entirely, letting the business model change (OD-1) without touching game logic.

**Related docs:** GES-014 (commerce policies that *grant* entitlements), GES-001 §2.6, PN-BP-001 §9 (offline-free boundary), PRS FR-ACC-002/FR-GST-001 (nothing free moved behind access), PN-GOV-001 §3.5.

---

## 1. The Core Rule

Every gated capability on the platform evaluates **entitlements**, never payment state. A game, feature, or content pack asks the entitlement system "does this player hold entitlement X?" and receives yes/no. *How* the player came to hold X (free grant, promotion, referral, admin grant, or purchase under some future model) is entirely invisible to the consuming game — that is the whole point.

| ID | Rule |
|---|---|
| ENT-01 | Access decisions consume entitlements, never payment information (Directive 007 mandate). |
| ENT-02 | An entitlement is a server-authoritative, per-player grant with a type, a scope, and an optional validity window (PN-GOV-001 §3.5). |
| ENT-03 | Games/features never see prices, payment status, or money — only entitlement possession. |
| ENT-04 | Entitlements can be granted by *any* mechanism (free default, promotion, referral, admin grant, or a future commerce policy) — the consuming code is identical regardless. |

## 2. The Offline-Free Firewall (non-negotiable)

| ID | Rule |
|---|---|
| ENT-05 | **The entire offline single-device experience requires NO entitlement, ever.** Every game playable offline/guest today remains entitlement-free forever. The entitlement system gates only *additive* online/premium capabilities (PN-BP-001 §9, PRS FR-GST-001, FR-ACC-002). |
| ENT-06 | No capability that is free today is ever moved behind an entitlement (Constitutional-weight, PN-BP-001 §9). Introducing the entitlement system never subtracts from the free core. |
| ENT-07 | A guest with no account holds an implicit "core-offline" access that is never revocable and never evaluated against payment. |

## 3. Canonical Entitlement Types

These are *types*, not prices. Each is granted by policy (GES-014) and evaluated by the platform:

| Entitlement | Gates (additive only) |
|---|---|
| **Multiplayer Access** | Online multiplayer participation (Stage 2). Offline is never gated by this. |
| **Premium Pack Access** | A specific premium content pack (if the model ever includes premium content). Free packs need no entitlement. |
| **Tournament Entry** | Entry to a specific tournament/tier (GES-010). |
| **Beta Tester Access** | Pre-release features. |
| **Creator Access** | Content-creation tools (if/when community content exists, PN-KB-009 §4). |
| **Moderator Access** | Community moderation tools (ROLE-MOD, PN-BP-001 §7). |
| **Administrator Access** | Admin platform (ROLE-ADMIN). |
| **Promotional Access** | Anything granted by a campaign (GES-015). |
| **Lifetime Access** | A permanent grant of some scope. |
| **Regional Access** | Region-scoped availability (GES-014 supports region-specific policy). |
| **Event Access** | Time-boxed event participation (GES-009). |

New entitlement types are added by admin/policy configuration (GES-019), not by code changes — the model is open-ended by design.

## 4. Entitlement Properties

| Property | Meaning |
|---|---|
| **Type** | Which capability (from §3 or an admin-defined type). |
| **Scope** | What it applies to (a pack id, a tournament id, a region, "all"). |
| **Validity** | Permanent, or a window (start/end) — supports time-limited passes (GES-014) without the game knowing about "passes." |
| **Source** | How it was granted (default/promo/referral/admin/commerce) — for audit (GES-019), never for access logic. |
| **Revocability** | Whether it can be revoked (e.g., a temporary pass expires; a fraud grant can be reversed) — core-offline (ENT-05) is never revocable. |

## 5. Why This Model Wins

- **Business-model-agnostic:** free, freemium, passes, lifetime, regional pricing, promotions — *all* are just different ways entitlements get granted (GES-014). Game logic never changes when the model does (Directive 007 mandate, resolves OD-1's impact on architecture).
- **Testable:** access is a pure function of held entitlements — verifiable without any payment system present.
- **Safe:** the offline-free firewall (ENT-05/06/07) is a structural guarantee, not a policy that could be misconfigured away.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial canonical entitlement system under Directive 007. |
