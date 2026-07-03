| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-002 | Party Points | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The behavioral rules for Party Points — the platform's soft currency: sources, sinks, limits, expiry, anti-farming, and administrative adjustment. Rates and amounts are **policy (configurable), never hardcoded** (GES-014, GES-019).

**Related docs:** GES-001, GDS-017 (Party Points integration rules), PN-KB-005 §8, PN-GOV-001 §3.5, PRS FR-PP-001..004.

---

## 1. Nature of Party Points

Party Points (PP) are a **server-authoritative, non-monetary, non-wagerable soft currency** earned through group/competitive play and spent on cosmetic recognition, content access, and tournament seeding. PP are never purchasable in a way that grants competitive advantage (no pay-to-win, PRS FR-PP-002) and are never exchanged peer-to-peer for real-world value (OOS-03).

## 2. Rules

| ID | Rule |
|---|---|
| PP-01 | PP are computed, stored, and adjusted server-side; no client-reported balance is trusted (PN-GOV-001 §3.5). |
| PP-02 | PP accrue only for identified players in online/competitive contexts; offline/casual/guest play never earns or requires PP (GES-001 §2.1, GDS-017 PP-02). |
| PP-03 | Every PP amount, rate, and multiplier is configurable policy (GES-014), never a hardcoded constant. |
| PP-04 | PP grant no purchasable competitive advantage (PRS FR-PP-002). |
| PP-05 | PP reinforce *playing together* — group completion, sportsmanship — not solo activity (PN-KB-005 §6, OOS-07). |

## 3. Sources (how PP are earned)

All sources are group/competitive and rate-configurable:
- Completing a full online multiplayer game with a group.
- Tournament participation and placement (GES-010).
- Group/team achievements (GES-004).
- Seasonal challenge completion (GES-009) — group-oriented (GES-007/008 constraints apply).
- Administrative grants (compensation, bonus events — GES-019).
- Promotional campaigns (GES-015).

**Explicitly not a source:** solo play, daily app-opens, solo streaks (OOS-07).

## 4. Sinks (how PP are spent)

- Cosmetic unlocks (titles, badges — GES-005).
- Content pack access where policy makes packs PP-purchasable (GES-014 — a policy option, not an assumption).
- Tournament entry where policy sets a PP entry cost (GES-010) — never a real-money-equivalent gate on the free core.
- Seasonal cosmetic rewards.

**Sinks matter for balance:** an economy with sources but no sinks inflates (GES-018). Every source is balanced against meaningful, desirable sinks.

## 5. Limits, Caps & Expiry

| ID | Rule |
|---|---|
| PP-06 | A configurable maximum balance / earn-rate cap exists to bound farming and inflation; the value is policy (GES-019). |
| PP-07 | Expiry is a *policy option*, not an assumption. The default is **no expiry** (expiring a player's earned currency is user-hostile and requires explicit Project-Owner justification if ever enabled). If enabled, expiry is disclosed to players before it applies. |
| PP-08 | Per-session and per-day earn caps (policy-configurable) blunt farming (GES-017). |

## 6. Anti-Farming (summary; full treatment GES-017)

- Earn caps per session/day (PP-08).
- PP only from *completed, legitimate* group games — abandoned/forfeited games yield reduced or no PP (GES-010, GES-017).
- Collusion/multi-account detection gates PP grants (GES-017).

## 7. Administrative Adjustment

Authorized admins may grant, deduct, or correct PP balances (compensation, error correction, bonus events) with every adjustment logged (actor/amount/reason/timestamp) per GES-019 and FR-ADM-003. No admin adjustment can create a pay-to-win advantage (PP-04 holds even for grants).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial Party Points spec under Directive 007. |
