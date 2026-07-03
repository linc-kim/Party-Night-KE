| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-017 | Analytics & Observability Requirements | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Functional requirements for analytics (`ANL`) and technical observability. This is a deliberately **constrained** domain — the platform's privacy commitment and its rejection of solo-engagement optimization both bear directly on it, and this document treats those as binding limits, not obstacles to route around.

**Related docs:** PN-GOV-019 §3 (privacy commitment — the "no data collected" promise), PN-KB-002 §2 (anti-solo-engagement), PN-BP-001 §3 (Analytics as a constrained pillar), §14 Risk 2.

---

## 1. Product Analytics (ANL) — constrained, currently blocked by OD-5

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-ANL-001 | The platform shall not collect, transmit, or store user analytics while the "no data collected" commitment stands; any change to this posture shall be a Tier 3 decision (OD-5). | All | C | PN-GOV-019 §3 |
| FR-ANL-002 | If product analytics are ever introduced, user-facing copy (currently "no data collected") shall be updated in the same release, and collection shall be disclosed and (where required) consented to. | Cond. | C | PN-GOV-019 §3, PN-BP-001 §14 Risk 3 |
| FR-ANL-003 | If introduced, analytics shall measure group-session health and product-decision-relevant signals; the platform shall not implement analytics whose purpose is to optimize solo time-on-app or drive re-engagement nagging. | Cond. | C | PN-KB-002 §2, OOS-07, PN-BP-001 §14 Risk 2 |
| FR-ANL-004 | If introduced, analytics data shall be minimized and shall not include content of gameplay (e.g., which dares were done) beyond aggregate, non-identifying signals. | Cond. | C | PN-GOV-019 §3 |

## 2. Technical Observability — Stage 2+

Distinct from product analytics: this is operational telemetry for keeping a live online platform healthy, not behavioral tracking of players.

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-ANL-005 | Once online services exist, the platform shall capture operational health signals (error rates, service availability, room/session failures) sufficient to detect and diagnose incidents. | 2 | C | PN-BP-001 §3 (Analytics pillar), NFR-REL |
| FR-ANL-006 | Operational observability shall not require collecting personally-identifying player behavior; it shall focus on system health, not individual player profiling. | 2 | C | PN-GOV-019 §3 |
| FR-ANL-007 | Client-side error containment (NFR-REL-001) shall, where privacy-compatible and once online services exist, surface aggregate crash signals to operators without transmitting personal data. | 2 | H | NFR-REL-001, FR-ANL-006 |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial analytics & observability requirements under Directive 005. |
