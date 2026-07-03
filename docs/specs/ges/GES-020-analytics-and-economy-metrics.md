| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-020 | Analytics & Economy Metrics | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Define the *economy* metrics needed to operate and balance the economy — constrained hard by the platform's privacy commitment and anti-solo-engagement stance. Metrics only, no implementation.

**Related docs:** PRS-017 (analytics — constrained), PN-GOV-019 §3 (privacy commitment / "no data collected"), PN-KB-002 §2, GES-018 (uses these to balance), OD-5.

---

## ⚠ Privacy Gate (read first)

Party Night's standing commitment is "no data collected" (PN-GOV-019 §3), and any change is gated by OD-5. There is a real, important distinction this document rests on:

- **Account-state the economy inherently needs** (an identified player's PP balance, entitlements, level) is *not* analytics — it is the state that makes the feature work, permitted for identified players by FR-PRF-004, held server-side (PN-GOV-001 §3.5).
- **Behavioral analytics/telemetry** (tracking what players do to optimize engagement) *is* the thing gated by OD-5 and the privacy commitment.

The economy metrics below are framed as **aggregate, non-behavioral operational metrics** wherever possible, and their collection remains subject to OD-5 (FR-ANL-001..004). This document does not authorize behavioral tracking; it specifies what the economy would measure *if/when* analytics are enabled under OD-5.

## 1. Economy Metrics (aggregate, operational)

| Metric | Purpose |
|---|---|
| PP earned / spent (aggregate) | Detect inflation/deflation; balance sources vs. sinks (GES-018). |
| XP earned (aggregate, if XP exists) | Progression pacing health. |
| Challenge completion rates (aggregate) | Are challenges achievable/engaging *for groups* (GES-007/008). |
| Tournament participation (aggregate) | Competitive-feature health (GES-010). |
| Reward redemption rates | Are rewards desirable; sink health. |
| Entitlement grant/usage (aggregate) | Access-model health (GES-013/014). |
| Promotion effectiveness (aggregate) | Did a campaign achieve its group-oriented goal (GES-015). |
| Retention *as group-play frequency* | **Framed as "are groups coming back to play together," never "is an individual grinding daily"** (PN-KB-002 §2). |

## 2. Hard Constraints

| ID | Rule |
|---|---|
| MET-01 | While "no data collected" stands, economy metrics beyond necessary account-state are not collected/transmitted without an OD-5 decision (PN-GOV-019 §3, FR-ANL-001). |
| MET-02 | Metrics measure *group-play and economy health*, never serve solo-engagement optimization (PN-KB-002 §2, FR-ANL-003). |
| MET-03 | Metrics never record the *content* of gameplay (which dares/answers) — only economy quantities (GES-015 ST-04 analog, PN-GOV-019 §3). |
| MET-04 | Metrics are aggregate/operational; individual behavioral profiling is out of scope (FR-ANL-006 spirit). |
| MET-05 | If analytics are enabled (OD-5), user-facing "no data collected" copy is updated in the same release (FR-ANL-002). |

## 3. The Framing Rule

Every economy metric is framed to answer *"is the economy healthy and are groups enjoying playing together,"* never *"how do we pull individuals back more often."* A metric whose only purpose is solo-retention optimization is rejected (PN-KB-002 §2), even within the economy.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial economy analytics/metrics spec under Directive 007; privacy-gated, group-framed. |
