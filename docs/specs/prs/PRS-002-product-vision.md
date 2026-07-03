| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-002 | Product Vision | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Bind this requirements library to the already-established vision, and translate the vision's success definition into measurable product outcomes that requirements can be validated against.

**Related docs:** PN-KB-001 (Vision — authoritative for mission/values), PN-KB-002 (Product Philosophy), PN-BP-001 §2 (staged evolution).

---

## 1. Authoritative Source

The vision is **not restated here as a second source of truth**. PN-KB-001 owns the Mission, Vision, Long-Term Goals, Success Definition, and Core Values; PN-KB-002 owns identity and boundaries. This document's only job is translation: turning those commitments into the measurable outcomes below, which the requirement catalogs then implement.

## 2. Vision-Derived Product Outcomes

Each outcome is measurable and maps to requirement families (traceability in PRS-020).

| ID | Outcome | Measure | Source |
|---|---|---|---|
| VO-01 | Zero-friction entry | A first-time guest reaches active gameplay in ≤ 10 seconds and ≤ 4 taps from app open, with zero reading of instructions required | PN-KB-001 §4.2, PN-KB-003 §3 |
| VO-02 | Permanent offline completeness | 100% of core games playable with the device in airplane mode after first successful load | PN-GOV-001 §3.2, PN-KB-003 §8 |
| VO-03 | Additive online layer | 0 features currently free/offline ever moved behind connectivity or account | PN-BP-001 §9 |
| VO-04 | Safety integrity | 0 paths from app entry to 18+ content that bypass the consent flow | PN-GOV-019 §1, PN-KB-001 §5 |
| VO-05 | Structural extensibility | A new game reaches the catalog touching ≤ its own module + registry entry | PN-KB-001 §4.4, PN-GOV-004 §1 |
| VO-06 | Trustworthy competition | 100% of Party Points/tournament outcomes computed server-side once those features exist | PN-GOV-001 §3.5, PN-KB-007 §7 |
| VO-07 | Group-first engagement | Product metrics prioritize group-session health; no requirement in this library optimizes solo time-on-app | PN-KB-002 §2, PN-BP-001 §14 Risk 2 |
| VO-08 | Cultural depth preserved | Every new market/content expansion meets the "deep and specific" content standard | PN-KB-009 §3 |

## 3. Anti-Goals as Binding Constraints

The Knowledge Base's "What Party Night Is Not" (PN-KB-002 §2) and the Blueprint's Product Boundaries (PN-BP-001 §10) are treated by this library as **binding negative requirements**: no requirement in PRS-004..017 may contradict them, and PRS-003 §4 (Out of Scope) enumerates them at requirement level.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial version under Directive 005. |
