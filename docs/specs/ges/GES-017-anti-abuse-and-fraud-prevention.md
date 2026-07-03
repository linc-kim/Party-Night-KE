| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-017 | Anti-Abuse & Fraud Prevention | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The behavioral protections against economy abuse. Behavior only — detection *implementation* is Technical Architecture / Security Spec territory (flagged in GES-000).

**Related docs:** GES-011 (distribution integrity), GES-002 (PP anti-farming), PN-GOV-019 (security), GDS-012 (competitive fairness), GES-019 (admin enforcement).

---

## 1. Threats & Required Protections

| ID | Threat | Required protection (behavioral) |
|---|---|---|
| AB-01 | **Collusion** (players cooperating to rig outcomes/rewards) | Detect anomalous cooperative patterns; DQ + reward reversal for confirmed collusion (GES-010 TR-11). |
| AB-02 | **Multi-account abuse** (one person, many accounts) | Detect linked accounts; block reward stacking, self-referral (REF-05), and vote-stuffing across accounts. |
| AB-03 | **Bot farming** (automated play to farm rewards) | Detect non-human play patterns; withhold rewards; the human-judged nature of many games (M-07/M-08) is itself a bot-resistance feature. |
| AB-04 | **Reward exploitation** (duplication, replay, timing attacks) | Idempotent, server-authoritative grants (GES-011 RD-01); no client-claimable rewards. |
| AB-05 | **Match fixing** (pre-arranged competitive outcomes) | Detect statistically implausible outcomes; DQ + reversal; server-authoritative results (PN-GOV-001 §3.5). |
| AB-06 | **Intentional forfeiting / throwing** | Reduced/zero rewards for abandonment (GES-010 TR-12); repeat offenders flagged. |
| AB-07 | **XP/PP farming** (repetitive low-effort grinding for currency) | Per-session/day earn caps (PP-08); rewards only from completed legitimate group play (RD-02). |
| AB-08 | **Referral abuse** (fake/ring referrals) | Activation-gated rewards (REF-01); ring detection (REF-05). |
| AB-09 | **Tournament abuse** (seeding manipulation, collusive brackets) | Server-authoritative seeding/results (FR-MM-003, FR-TRN-003); anomaly detection. |
| AB-10 | **Reward duplication** | Idempotency (RD-01); reconciliation/audit of the reward ledger. |
| AB-11 | **Administrator abuse** (insider grants/manipulation) | Every admin economy action logged with actor/reason (FR-ADM-003); sensitive actions require elevated authorization; admin cannot silently self-grant (GES-019). |

## 2. Enforcement Principles

| ID | Rule |
|---|---|
| AB-12 | Enforcement is server-authoritative and auditable; every reversal/DQ is logged (dispute-resolvable by Support, PN-BP-001 §7). |
| AB-13 | Enforcement never touches offline/casual play (nothing of value is earned there, so there is nothing to farm — GES-001 §2.1). Anti-abuse is a Stage-3, online-economy concern only. |
| AB-14 | False-positive care: legitimate players are not punished for normal group play; ambiguous cases favor the player pending review (a party app must not feel like an accusatory anti-cheat system, PN-KB-002 §1). |
| AB-15 | Anti-abuse detection collects only what integrity requires and respects the privacy commitment (PN-GOV-019 §3) — it is integrity tooling, not behavioral surveillance. |

## 3. Capability Flag

Robust fraud/abuse *detection* requires Technical Architecture and Security-Spec-level design (signals, thresholds, ML/heuristics) not defined here. **Flagged in GES-000 as requiring TAS + Security Spec support** — this document defines the *behavioral requirements* those systems must satisfy.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial anti-abuse & fraud prevention spec under Directive 007. |
