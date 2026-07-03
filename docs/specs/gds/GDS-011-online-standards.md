| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-011 | Online Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The design rules for the online *additive* layer — how a game behaves when connected, without ever gating what offline already provides. Stage 2+.

**Related docs:** PRS-011 (online requirements), PN-BP-001 §9 (canonical offline/online), GDS-009 (multiplayer), GDS-010 (offline).

---

## Mandatory Online Rules

| ID | Rule | Source |
|---|---|---|
| ONL-01 | Online capability is strictly additive: enabling it never removes, gates, or degrades any offline/guest capability. | PRS FR-ONL-001, PN-BP-001 §9 |
| ONL-02 | An online-only action attempted offline degrades to a clear "unavailable offline — here's what you can still do" state, never a blank/broken screen. | PRS FR-ONL-003 |
| ONL-03 | Connectivity loss never interrupts an offline-capable activity in progress. | PRS FR-ONL-002, FR-OFF (GDS-010) |
| ONL-04 | Server-authoritative values are the sole truth for competitive/currency data; the client treats them as display-only. | PRS FR-ONL-006, PN-GOV-001 §3.5 |
| ONL-05 | No feature that exists free/offline is ever moved behind connectivity or an account after the fact (Constitutional-weight). | PN-BP-001 §9, PRS FR-ACC-002 |

## The Additive Test (every online game feature must pass)

Before an online feature is added to a game, its spec answers: *"What is the offline/no-account player's experience of this?"* Acceptable answers include "identical" or "this specific enhancement is simply unavailable to them, and that is fine because it is additive." An unacceptable answer is any that makes the offline player's *existing* experience worse. A feature that cannot pass this test is redesigned or rejected (PRS FR-ONL-005).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial online standards under Directive 006. |
