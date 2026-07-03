| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| AI-003 | Reading Order | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Tell a session *exactly* which documents to read for its task — and no more. This is the core token-saving device: never load the whole repo. This complements the governance-mandated general reading order (`PN-GOV-006 §1`, which is authoritative for the minimum required before any work); the tables below are the practical, task-segmented extension of it.

---

## Always (the universal minimum, ~3 short docs)

Every session, regardless of task: **AI-001** (onboarding) → **AI-002** (current state) → this doc's row for your task. Then the pre-work checklist in **AI-009 §4**.

## Task-Specific Reading

Read the universal minimum plus the rows below. "Skim" = read the index/relevant section, not cover-to-cover.

| Task | Read (beyond the universal minimum) |
|---|---|
| **Writing/continuing a specification** | `PN-GOV-006` (AI Collab Guide, full), `PN-GOV-003` (Doc Standards), `PN-GOV-007` (ADR template), the relevant existing spec library index (`PRS-000`/`GDS-000`/`GES-000`), and the KB docs the spec draws on (skim `PN-KB-000` index to pick). AI-007 (spec lifecycle). |
| **Technical Architecture / backend** | `PN-BP-001` (full — layers/§5, deps/§8, offline-online/§9), `PN-KB-007` (technical philosophy), `PRS-005/009/011/012` (NFRs, platform, online, multiplayer), `GDS-006` (engines), `GES-013` (entitlements), `PN-GOV-004` (eng standards), `PN-GOV-019` (security). |
| **Game design (individual game spec)** | `GDS-000` index + `GDS-002` (template — you fill it) + `GDS-028` (validation checklist), `GDS-005/006` (mechanics/engines), the game's genre in `GDS-025`, `PN-KB-005` (catalog). Skim the reference games' existing code if touching them. |
| **Design / UI-UX work** | `PN-KB-008` (UX philosophy), `GDS-007` (UI/UX standards), `GDS-008` (accessibility), `PRS-005 §2` + `PRS-016`. |
| **Economy / rewards / commerce** | `GES-000` index + `GES-001` (philosophy) + `GES-013` (entitlements) + `GES-014` (commerce policy), plus the specific GES doc for the feature. `PN-KB-005 §6-8`. |
| **Security review** | `PN-GOV-019` (Security Governance), `PRS-005 §9` (security NFRs), `GES-017` (anti-abuse) if economy-related, `PN-GOV-010` (risks — esp. RISK-001 consent). |
| **Deployment / DevOps** | `PN-GOV-018` (Deployment Governance), `PN-GOV-012` (Git/Branching), `PN-GOV-014` (Versioning), `PRS-005 §10` (offline resilience). |
| **Performance optimization** | `PN-KB-003 §7` + `PN-KB-007 §6` (perf/offline philosophy), `PRS-005 §1` (perf NFRs), audit findings (bundle size DEBT-010). |
| **Bug fixing (existing app)** | `PARTY-NIGHT-ENGINEERING-AUDIT.md` (the relevant finding), the specific file, `PN-GOV-005` (coding standards), `PN-GOV-011` (Definition of Done). Check `PN-GOV-010`/`016` for whether it's a known risk/debt. |
| **Documentation work** | `PN-GOV-003` (Doc Standards), `PN-GOV-020` (Knowledge Management), and this AI system (`AI-000`). |
| **Testing** | `PN-GOV-016` (Testing Philosophy), `PRS-018` (acceptance), `GDS-028` (game validation), the code under test. |
| **Deciding an Open Decision (OD)** | The OD's home doc (`PRS-019`/`GDS-000 §4.3`/`GES-000 §4.4`) + the KB principle it touches. |

## Rule

If your task isn't listed, read the universal minimum, then use **AI-005** (repo navigation) to find the right category, and read that category's *index* first. Escalate to full docs only as needed. When in doubt about scope, ask rather than loading everything.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial task-segmented reading order under Directive 008. |
