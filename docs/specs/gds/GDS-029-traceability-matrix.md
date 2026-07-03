| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-029 | Traceability Matrix | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Trace every GDS framework document upstream to the PRS, Blueprint, Knowledge Base, and Governance that authorizes it — satisfying the Directive 006 mandate that GDS content be fully traceable.

**Related docs:** all GDS docs; PRS-020 (the PRS's own matrix); PN-BP-001; PN-KB-*; PN-GOV-*.

---

## Upstream Traceability (GDS doc → origin)

| GDS doc | PRS | Blueprint | Knowledge Base | Governance |
|---|---|---|---|---|
| GDS-001 Philosophy | PRS-002 | BP §3 | KB-002, KB-003, KB-008 | — |
| GDS-002 Universal Template | PRS-004/009 | BP §4 | KB-005 | GOV-013 |
| GDS-003 Game Lifecycle | PRS-004 | BP §9 | KB-003 | — |
| GDS-004 Player Lifecycle | PRS FR-GST/SAF | BP §4 | KB-004 | — |
| GDS-005 Mechanics | — | BP §4, §6 | KB-005 §4 | GOV-004 §1.3 |
| GDS-006 Engines | PRS-009 | BP §6 | KB-003 §1 | GOV-004 §1.3 |
| GDS-007 UI/UX | PRS-005 §2 | — | KB-008 | GOV-005 §6 |
| GDS-008 Accessibility | PRS-016, PRS-005 §5 | — | KB-008 §4 | GOV-004 §3 |
| GDS-009 Multiplayer | PRS-012 | BP §9 | KB-003 §4 | GOV-001 §3.5 |
| GDS-010 Offline | PRS-010 | BP §9 | KB-003 §8 | GOV-001 §3.2 |
| GDS-011 Online | PRS-011 | BP §9 | KB-003 §9 | GOV-001 §3.5 |
| GDS-012 Competitive | PRS-014 | BP §2 | KB-004 §4 | GOV-001 §3.5 |
| GDS-013 Tournament | PRS-012 §5 | BP §4, §8 | KB-005 §7 | GOV-001 §3.5 |
| GDS-014 Scoring | PRS FR-OFF-005 | BP §9 | — | GOV-001 §3.5, GOV-004 §1.2 |
| GDS-015 Statistics | PRS-017, FR-PRF-004 | BP §3 | KB-002 §2 | GOV-019 §3 |
| GDS-016 Match History | PRS FR-PRF-004 | BP §4 | KB-006 §5 | GOV-019 §3 |
| GDS-017 Party Points | PRS-014 §1 | BP §4 | KB-005 §8 | GOV-001 §3.5 |
| GDS-018 Achievements | PRS-014 §2 | BP §4 | KB-005 §6, KB-006 §5 | GOV-001 §3.5 |
| GDS-019 AI Opponents | — (**gap: OD-8**) | — (**gap**) | KB-002 §2, KB-009 §6 | — |
| GDS-020 Spectator | — (**gap: OD-9**) | BP §6 (E-13 conceptual) | KB-006 §4 | GOV-019 (privacy) |
| GDS-021 Replay | — (**gap: OD-10**) | BP §6 (E-12 conceptual) | KB-009 §2 | GOV-019 §3 |
| GDS-022 Content Pack | PRS-015 | BP §4 | KB-005 §5, KB-009 | GOV-019 §1 |
| GDS-023 Localization | PRS FR-CNT-005 | — | KB-009 §3 | — |
| GDS-024 Difficulty | PRS FR-SET | — | KB-008 §3 | GOV-017 §3 |
| GDS-025 Game Taxonomy | — | BP §4 | KB-005 §2-3 | — |
| GDS-026 Mechanic Taxonomy | — | BP §4 | KB-005 §4 | — |
| GDS-027 Dependency Matrix | PRS-020 | BP §8 | — | GOV-004 §1.3 |
| GDS-028 Validation | PRS-018 | — | — | GOV-011, GOV-015 |

## Coverage Assertion & Flagged Gaps

Every GDS document traces upstream. **Three documents (GDS-019 AI, GDS-020 Spectator, GDS-021 Replay) trace to Knowledge Base/Blueprint but have a deliberate PRS gap** — they describe capabilities the PRS does not yet contain. These gaps are **intentional and flagged**, not omissions: they are exactly the "mechanics requiring new platform capabilities not covered by the PRS/Blueprint" the directive asked to surface. Each is tied to a new open decision (OD-8/9/10) in GDS-000 §Final Review. Additional capability gaps (drawing, real-time) are flagged in GDS-005/025/026/027.

## Forward Traceability (GDS → downstream)

Individual game specifications (`GDS-1NN`) inherit this entire framework. The framework also feeds: the Technical Architecture Spec (engines E-01..13, transport-agnostic logic), the Game Economy Spec (GDS-017 integration contract), the Design System Spec (GDS-007 UI kit), and the Testing Spec (GDS-028 validation → test cases).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial GDS traceability matrix under Directive 006; three intentional PRS gaps flagged. |
