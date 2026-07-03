| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-019 | Risks, Assumptions & Constraints | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Capture the requirement-level risks, the assumptions this library rests on, the fixed constraints it operates within, and the open decisions that must be resolved before affected requirements can proceed. This is the PRS's own register; platform-level risks live in PN-BP-001 §14 and engineering risks in PN-GOV-010 — this cross-references, never duplicates.

**Related docs:** PN-GOV-010 (Risk Register), PN-BP-001 §14 (platform risks), PRS-003 (scope conditioned on open decisions).

---

## 1. Requirement-Level Risks

| ID | Risk | Impact | Mitigation |
|---|---|---|---|
| PRSR-01 | Requirements are written against a codebase that has not yet completed Stage 0 repairs (unreachable consent gate, dead settings); implementers may treat "current behavior" as the spec and re-encode the defect. | Safety (consent) and trust (settings) | Stage 0 requirements explicitly specify the *corrected* behavior and cite the audit finding; FR-SAF-007 mandates a test that would fail on the defective behavior. |
| PRSR-02 | The additive-only guarantee (FR-ONL-001/FR-ACC-002) is easy to violate incrementally — one "small" feature moved behind login at a time. | Erodes the founding offline promise | Elevated to Constitutional-weight (PN-BP-001 §9); FR-ACC-002 verification is inspection at every online-feature review. |
| PRSR-03 | Constrained domains (Analytics, Notifications, Friends) may be implemented in engagement-maximizing ways under future growth pressure. | Product-identity drift (PN-KB-002 §2) | FR-ANL-003, FR-NTF-002, FR-COM-003 encode the constraint; PN-BP-001 §14 Risk 2 requires each such spec to state how it serves group play. |
| PRSR-04 | Server-authority requirements (FR-PP-001, FR-TRN-003) are cheap to state and expensive to honor; a rushed Stage 3 could ship client-trusting shortcuts. | Competitive trust collapse (PN-KB-007 §7) | Hard automated-test acceptance gate (PRS-018 §3); Constitutional tenet (PN-GOV-001 §3.5). |

## 2. Assumptions

| ID | Assumption | If false |
|---|---|---|
| PRSA-01 | Stage 1 (structural consolidation) completes before Stage 2 (online) begins. | Materially different risk profile; PN-BP-001 §14 Risk 6 requires an explicit ADR to parallelize — this library's stage tags assume the sequential path. |
| PRSA-02 | The current content (Kenyan decks, cultural material) is retained as the product's core asset. | Undermines VO-08 and the entire content-moat premise (engineering audit, PN-KB-005). |
| PRSA-03 | A git history / rollback capability exists or will be established (audit RISK-009 open). | No safety net for implementing these requirements; flagged in PN-GOV-010 RISK-009. |
| PRSA-04 | "Party Night" remains a PWA (no native fork). | Invalidates NFR-PORT-001 and OOS-02; would require Constitutional amendment. |

## 3. Open Decisions (Owned by Project Owner — Block Affected Requirements)

These are the decisions this library deliberately does **not** make, consistent with the Knowledge Base's deferrals. Affected requirements are conditioned on them (PRS-003 §3).

| ID | Open decision | Blocks | Source |
|---|---|---|---|
| OD-1 | Business model (free / freemium / premium content — and if premium, its shape) | FR-PP-004, all Payments-domain detail | PN-KB-005 §5, PN-BP-001 §14 Risk 3 |
| OD-2 | Minimum identity required to join a friend's private room (fully anonymous vs. lightweight identity) | FR-INV-002 detail | PN-KB-001 §5 |
| OD-3 | Ludo: finish the built-but-unrouted game, or remove it | Whether Ludo appears in the registry (FR-PLT-001) | Audit open question, DEBT-009 |
| OD-4 | Light theme: finish or cut the partial implementation | Theme-related NFRs scope | Audit open question, DEBT-012 |
| OD-5 | Whether/when to introduce any analytics, changing the "no data collected" stance | FR-ANL-001..004 | PN-GOV-019 §3 |
| OD-6 | Tournament prize posture (cachet-only vs. real-world value) + required legal review | FR-TRN-004 | PN-BP-001 §14 Risk 4, PN-KB-005 §7 |
| OD-7 | Whether Discord remains the permanent community home or an in-app community layer is eventually built | Scope of PRS-013 / future Community Spec | PN-KB-006, PN-BP-001 §14 |

## 4. Parking Lot (Future Ideas — Not Requirements)

Ideas surfaced but deliberately kept out of the mandatory set, held here so they aren't lost or smuggled into requirements: deep progression/guild systems (OOS-09, deferred per PN-KB-009 §2), AI-assisted content generation (PN-KB-009 §6), public/partner SDK (PN-KB-009 §5), multi-region infrastructure (PN-BP-001 §13). Promotion of any item from this lot to a requirement is a Tier 2/3 decision with its own ADR.

## 5. Fixed Constraints (Non-Negotiable Inputs)

- Web-first PWA, no native fork (PN-GOV-001 §3.1).
- Offline-first, permanently (PN-GOV-001 §3.2).
- Server-authoritative for anything of value (PN-GOV-001 §3.5).
- Consent/age-gating permanent and unbypassable (PN-GOV-019 §1).
- Privacy commitment holds until formally revised (PN-GOV-019 §3).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial risks/assumptions/constraints/open-decisions register under Directive 005. |
