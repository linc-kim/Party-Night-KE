| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-021 | Economy Traceability Matrix | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Trace every GES document upstream to the PRS, GDS, Blueprint, Knowledge Base, and Governance that authorizes it — satisfying the Directive 007 traceability mandate.

**Related docs:** all GES docs; PRS-014/017/019; GDS-012/017/018; PN-BP-001; PN-KB-*; PN-GOV-*.

---

## Upstream Traceability

| GES doc | PRS | GDS | Blueprint | Knowledge Base | Governance |
|---|---|---|---|---|---|
| GES-001 Philosophy | FR-PP, FR-ACH | GDS-012/017/018 | BP §4, §9, §10 | KB-002 §2, KB-005 §6-8, KB-004 §4 | GOV-001 §3.5 |
| GES-002 Party Points | FR-PP-001..004 | GDS-017 | BP §4, §6 | KB-005 §8 | GOV-001 §3.5 |
| GES-003 XP & Levels | — (**gap: OD-15**) | GDS-018 | BP §4 | KB-002 §2 | — |
| GES-004 Achievements | FR-ACH-001..004 | GDS-018 | BP §4 | KB-005 §6, KB-006 §5 | GOV-001 §3.5 |
| GES-005 Badges/Titles | FR-PP-002 | GDS-018 | BP §4 | KB-006 §5 | — |
| GES-006 Progression | FR-PRF-004 | GDS-017/018 | BP §4 | KB-005 §6 | GOV-001 §3.5 |
| GES-007 Daily Challenges | — (**gap: OD-16**) | — | BP §4 | KB-002 §2, OOS-07 | — |
| GES-008 Weekly Challenges | — | — | BP §4 | KB-002 §2 | — |
| GES-009 Seasonal | FR-CNT-007 | — | BP §12 | KB-009 §7 | — |
| GES-010 Tournament Rewards | FR-TRN-001..005 | GDS-013 | BP §4, §14 | KB-005 §7 | GOV-001 §3.5 |
| GES-011 Reward Distribution | — | GDS-014 | — | — | GOV-001 §3.5 |
| GES-012 Leaderboards | FR-PRF-005 | GDS-012 | — | KB-006 §5, KB-004 §4 | GOV-001 §3.5 |
| GES-013 Entitlements | FR-ACC-002, FR-GST-001 | — | BP §4, §9 | KB-001 §5 | GOV-001 §3.5 |
| GES-014 Commerce Policies | — (**gap: OD-1**) | — | BP §9, §10, §14 | KB-005 §5 | — |
| GES-015 Promotions | — | — | BP §12 | KB-002 §2 | GOV-019 §3 |
| GES-016 Referral | — | — | BP §4 | KB-006, KB-002 §2 | GOV-019 §3 |
| GES-017 Anti-Abuse | FR-MM-003, FR-TRN-003 | GDS-012 | BP §14 | — | GOV-019 |
| GES-018 Balancing | — | GDS-018 | BP §14 | KB-005, KB-009 §7 | — |
| GES-019 Admin Controls | FR-ADM-001..006 (**partial — new caps**) | — | BP §4, §7 | — | GOV-019 §5 |
| GES-020 Analytics | FR-ANL-001..006 (**gap: OD-5**) | GDS-015 | BP §3 | KB-002 §2 | GOV-019 §3 |

## Coverage & Flagged Gaps

Every GES document traces upstream. **Deliberate, flagged gaps** (surfaced in GES-000 §Final Review, not silent omissions):
- **GES-003 (XP/levels)** — no PRS authorization; flagged as optional, tied to **OD-15**.
- **GES-007 (daily challenges)** — direct tension with OOS-07; flagged **OD-16**, streak-free/group-only or omit.
- **GES-014 (commerce)** — business model undecided; tied to **OD-1** (pre-existing).
- **GES-019 (admin controls)** — exceeds current PRS admin reqs; requires **Admin Platform Spec + new PRS admin reqs**.
- **GES-020 (analytics)** — gated by **OD-5** (privacy commitment).
- **GES-017 (anti-abuse detection)** — requires **TAS + Security Spec** for detection design.

## Forward Traceability (GES → downstream)

GES feeds: the **Technical Architecture Spec** (entitlement evaluation, server-authoritative ledger, policy engine, anti-fraud detection), the **Admin Platform Spec** (GES-019 controls), the **Security Spec** (GES-017 detection), individual **game specs** (GDS-1NN consume Party Points/achievements per GES-002/004/017 integration contracts), and a future **payment integration** (out of scope here — GES defines only the entitlement/policy behavior it must satisfy).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial GES traceability matrix under Directive 007; six flagged gaps. |
