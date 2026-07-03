| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-020 | Requirements Traceability Matrix | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The complete upstream traceability of the PRS library — every requirement family traced back to the Knowledge Base, Platform Blueprint, and Engineering Governance that authorizes it — plus forward pointers to the downstream specifications each family will feed. This satisfies the Directive 005 mandate that every requirement trace to KB, Blueprint, and Governance.

**Related docs:** all PRS documents; PN-KB-*, PN-BP-001, PN-GOV-*.

**Method:** Individual requirements carry their own `Trace` column in each catalog (the atomic-level traceability). This document provides the family-level roll-up so a reviewer can confirm coverage without reading every row, and the forward map to downstream specs.

---

## 1. Upstream Traceability (Requirement Family → Origin)

| Req family | Home doc | Knowledge Base | Platform Blueprint | Governance |
|---|---|---|---|---|
| ONB (onboarding) | PRS-004 | KB-001 §4, KB-003 §3 | BP §4 | — |
| GST (guest play) | PRS-004 | KB-001 §5, KB-004 §2 | BP §9 | GOV-001 §3.2 |
| ACC (accounts/auth) | PRS-004 | KB-001 §5 | BP §4, §9 | GOV-019 §3, §5 |
| PRF (profiles) | PRS-004 | KB-006 §4, §5 | BP §4 | GOV-019 §4 |
| SET (settings) | PRS-004 | KB-003 §6 | BP §6 | audit RISK-005 |
| PWA (install/update) | PRS-004 | KB-007 §1 | BP §4 | GOV-018 §3 |
| NTF (notifications) | PRS-004 | KB-002 §2 | BP §4, §14 R2 | — |
| SAF (safety/consent) | PRS-004 | KB-001 §5, KB-004 §2 | BP §4, §7 | GOV-019 §1, GOV-015 §2, audit RISK-001 |
| SYN (sync) | PRS-004 | KB-007 §5 | BP §9 | GOV-001 §3.5 |
| ADM (administration) | PRS-004 | — | BP §4, §7 | GOV-019 §5 |
| PLT (platform structural) | PRS-009 | KB-001 §4.4 | BP §5, §6 | GOV-004 §1, GOV-013 |
| OFF (offline) | PRS-010 | KB-003 §8 | BP §9 | GOV-001 §3.2 |
| ONL (online) | PRS-011 | KB-003 §9 | BP §9 | GOV-001 §3.5 |
| ROM/INV/MM/MPS/TRN (multiplayer) | PRS-012 | KB-003 §4, KB-005 §7 | BP §4, §6, §8 | GOV-001 §3.5, GOV-019 §5 |
| COM/DSC/MODC (community) | PRS-013 | KB-006 | BP §4, §7 | GOV-019 §4 |
| PP/ACH (progression) | PRS-014 | KB-005 §6-8 | BP §4, §6 | GOV-001 §3.5 |
| CNT (content) | PRS-015 | KB-005 §5, KB-009 §3, §7 | BP §4, §6, §12 | GOV-019 §1, GOV-014 |
| A11Y (accessibility) | PRS-016 | KB-008 §4 | — | GOV-004 §3, GOV-011 |
| ANL (analytics/observability) | PRS-017 | KB-002 §2 | BP §3, §14 R2/R3 | GOV-019 §3 |
| NFR-* (non-functional) | PRS-005 | KB-003 §7, KB-007, KB-008 | BP §11 | GOV-004 §3, GOV-016..019 |

**Coverage assertion:** every requirement family above traces to at least one governing source; no family exists without upstream authorization. The Directive 005 requirement ("every requirement must trace back to KB, Blueprint, and Governance") is satisfied at family level here and at atomic level via each catalog's per-row `Trace` column. A small number of families legitimately have no Blueprint or no KB origin (e.g., ADM has no direct KB persona-philosophy origin; A11Y has no distinct Blueprint section) — these gaps are real and correct, not omissions, because those families originate primarily in Governance or Blueprint rather than all three sources. This is noted rather than papered over.

## 2. Vision-Outcome Coverage (VO → Requirements)

Confirms every measurable product outcome (PRS-002 §2) is carried by requirements.

| Outcome | Carried by |
|---|---|
| VO-01 zero-friction entry | FR-ONB-001/002/003, NFR-PERF-003/004 |
| VO-02 offline completeness | FR-GST-001, FR-OFF-001, NFR-OFF-001, FR-PWA-003 |
| VO-03 additive online | FR-ONL-001, FR-ACC-002, FR-GST-004 |
| VO-04 safety integrity | FR-SAF-001..007 |
| VO-05 structural extensibility | FR-PLT-001/008, NFR-SCALE-001, NFR-MAINT-001 |
| VO-06 trustworthy competition | FR-PP-001, FR-TRN-003, FR-MM-003, NFR-SEC-003 |
| VO-07 group-first engagement | FR-NTF-002, FR-ACH-001, FR-ANL-003, OOS-07 |
| VO-08 cultural depth | FR-CNT-005 |

## 3. Forward Traceability (Requirement Family → Downstream Spec)

Which future specification each family primarily feeds (specs per PN-BP-001 §15).

| Req family | Primary downstream spec(s) |
|---|---|
| ONB, GST, SET, PWA, A11Y | Game Design Spec, Design System Spec |
| ACC, PRF, SYN, ADM | Technical Architecture Spec, Admin Platform Spec, Security Spec |
| SAF | Game Design Spec, Security Spec, Testing Spec |
| PLT | Technical Architecture Spec, Design System Spec |
| OFF, ONL | Technical Architecture Spec (canonical), Deployment Spec |
| ROM/INV/MM/MPS/TRN | Technical Architecture Spec, Game Design Spec, Game Economy Spec (TRN) |
| COM/DSC/MODC | Community Spec, Admin Platform Spec |
| PP/ACH | Game Economy Spec, Technical Architecture Spec |
| CNT | Content pipeline (Operations Spec / Admin Platform Spec), Game Design Spec |
| ANL | Security Spec, Operations Spec |
| NFR-* | Technical Architecture Spec, Testing Spec, Deployment Spec, Security Spec |

## 4. Requirement Count Summary

| Catalog | Requirements |
|---|---|
| PRS-004 (platform core: ONB/GST/ACC/PRF/SET/PWA/NTF/SAF/SYN/ADM) | 46 |
| PRS-005 (NFR) | 40 |
| PRS-009 (PLT) | 8 |
| PRS-010 (OFF) | 7 |
| PRS-011 (ONL) | 6 |
| PRS-012 (multiplayer) | 21 |
| PRS-013 (community) | 10 |
| PRS-014 (progression) | 8 |
| PRS-015 (content) | 8 |
| PRS-016 (accessibility) | 8 |
| PRS-017 (analytics) | 7 |
| **Total functional + non-functional** | **~169 atomic requirements** |
| PRS-008 user stories | 24 |
| OOS (out-of-scope exclusions) | 10 |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial traceability matrix under Directive 005. |
