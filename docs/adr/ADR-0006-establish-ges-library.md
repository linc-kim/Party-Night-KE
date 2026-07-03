# ADR-0006: Establish the Game Economy Specification with an Entitlement-Driven, Policy-Configurable Model

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 2026-07-03 |
| Deciders | Project Owner (Directive 007), AI Engineering Session (drafted) |
| Tier | 3 |
| Related | DEC-0008, ADR-0004 (numbered spec libraries), GES-000, GES-013, PRS-019 (OD-1/5/6), GDS-000 |

## Context

Directive 007 commissioned the Game Economy Specification — every progression, reward, entitlement, access, tournament, seasonal, promotional, administrative, and commerce rule governing the platform — with three hard mandates: (1) platform-driven, not payment-driven (no hardcoded prices, no assumed business model); (2) full runtime admin configurability without deployment; (3) traceability to the existing document stack. The economy is also the platform's highest-risk area for self-betrayal: XP, daily challenges, streaks, and leaderboards are the classic machinery of the solo-engagement grind and loser-shaming that the Knowledge Base explicitly rejects (PN-KB-002 §2, PN-KB-006 §5).

## Decision

Adopt the 22-document GES library (`docs/specs/ges/`, `GES-000`–`GES-021`) at status **Review**, built on two load-bearing ideas: (1) an **entitlement-driven access model** (GES-013) where the platform evaluates *held entitlements*, never payment state, decoupling access from money so the business model (OD-1) is configurable policy (GES-014) that never touches game logic; and (2) a **casual/offline economy firewall** (GES-001 §4) making the entire economy additive, Stage-3, and structurally incapable of gating anything free today (ENT-05/06). Five new open decisions (**OD-15..19**) are surfaced for the Project Owner. No prices, subscriptions, or purchase models are hardcoded anywhere. No naming conflict arises (ADR-0004 governs numbered libraries).

## Alternatives Considered

- **Design a concrete business model (e.g., a subscription or one-time-purchase economy).** Rejected — directly violates the Directive's "no assumed model / no hardcoded prices" mandate and would prematurely resolve OD-1, which is a Project-Owner business decision.
- **Import conventional economy mechanics (XP grind, daily streaks, global ladders) as-is.** Rejected — these directly contradict PN-KB-002 §2 (anti-solo-engagement), OOS-07 (no solo daily streaks), and PN-KB-006 §5 (no loser-shaming). Instead, each was either hard-constrained to a group-oriented form or flagged as an open decision with a recommendation to omit (OD-15 XP, OD-16 daily challenges).
- **Gate access on payment state directly (ask "did they pay").** Rejected in favor of the entitlement model — payment-coupled access forces game logic to change whenever the business model changes and makes the offline-free guarantee a fragile policy rather than a structural one.

## Consequences

- **Positive:** the business model can change (or not exist) with zero game-logic impact; the offline-free core is structurally protected (ENT-05/06); the economy's philosophy-eroding hazards are each resolved by explicit rule; five genuine product decisions are surfaced rather than silently made.
- **Negative / tradeoffs:** the economy defines substantial new platform machinery not yet in the PRS/Blueprint — a server-authoritative ledger, entitlement/policy engines, anti-fraud detection, and a large Admin economy console (GES-019) — all flagged as future TAS/Admin-Platform/Security-Spec work. The four inherent tensions (XP, daily challenges, leaderboards, referrals) will recur in live-ops and must be actively held.
- **Follow-up required:** Master Project Index updated (§2e); Decision Log DEC-0008; ADR README updated; OD-15..19 recorded in GES-000; recommended PRS additions (entitlement system, policy engine, expanded admin controls) noted for Stage-3 scheduling.

## Notes

Follows the established pattern (ADR-0001..0005): a Directive-authorized foundational decision accepted in the same session it is proposed, the Directive constituting Tier 3 authorization. No Technical Architecture, payment integration, or individual game specification written, per the directive's stop instruction.
