| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-000 | Game Economy Specification — Index & Final Review | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Entry point to the Game Economy Specification library — conventions, document map, and the Directive 007 Final Review (conflicts, TAS needs, new Admin Dashboard capabilities, new open decisions).

**Related docs:** PRS-000, GDS-000, PN-BP-001, PN-GOV-002 §2e (registration).

**Status:** All 22 GES documents are at **Review**, not Active — a specification binds only after explicit Project-Owner sign-off (PN-GOV-006 §2). The library is complete and internally consistent, awaiting that sign-off.

---

## 1. What This Library Is

The GES (`docs/specs/ges/`, `GES-000`–`GES-021`) defines every progression, reward, entitlement, access, achievement, tournament, seasonal, promotional, administrative, and commerce rule that governs Party Night — as **behavior and configurable policy, never as prices or payment integrations.** It is the economic layer beneath the platform, entirely additive and Stage-3, living wholly on the competitive/online side of the casual/offline firewall.

## 2. Document Map

| Range | Docs |
|---|---|
| Foundation | GES-000 Index, GES-001 Philosophy |
| Currencies & progression | GES-002 Party Points, GES-003 XP/Levels *(optional, OD-15)*, GES-004 Achievements, GES-005 Badges/Titles, GES-006 Progression |
| Challenges & seasons | GES-007 Daily *(flagged OD-16)*, GES-008 Weekly, GES-009 Seasonal |
| Rewards & competition | GES-010 Tournament Rewards, GES-011 Reward Distribution, GES-012 Leaderboards |
| Access & commerce | **GES-013 Entitlement System (canonical access model)**, GES-014 Commerce & Access Policies |
| Campaigns | GES-015 Promotions, GES-016 Referral |
| Integrity & tuning | GES-017 Anti-Abuse, GES-018 Balancing |
| Operations | GES-019 Admin Controls, GES-020 Analytics |
| Trace | GES-021 Traceability Matrix |

## 3. The Two Load-Bearing Ideas

1. **Entitlement-driven access (GES-013):** the platform asks *"what entitlements does this player hold,"* never *"did they pay."* This decouples access from money entirely, so the business model (OD-1) can be anything — free, freemium, passes, lifetime, regional — expressed as configurable policy (GES-014) without touching game logic. It also structurally guarantees the offline-free firewall (ENT-05/06): nothing free today can ever be moved behind access.
2. **The casual/offline firewall (GES-001 §4):** the entire economy is additive and Stage-3. No economy pressure ever crosses into casual or offline play. A group at a party sees no economy at all — permanently.

## 4. Final Review (Directive 007 Mandate)

### 4.1 Conflicts with PRS / GDS / Blueprint / Knowledge Base

**No hard contradictions were found** — but four genuine *tensions* were surfaced and handled by explicit constraint rather than silent resolution, because the economy is where the platform is most tempted to betray its own philosophy:

| Tension | With | Resolution in this library |
|---|---|---|
| XP/levels as a grind treadmill | PN-KB-002 §2 (anti-solo), anti-grind | Constrained (GES-003 XP-01..07: group-only, cosmetic-only, no power) **and flagged optional (OD-15)** with a recommendation to prefer achievements. |
| "Daily challenges" as a solo-streak mechanic | OOS-07 (bans solo daily-open streaks), PN-KB-002 §2 | Permitted **only** streak-free and group-completion-only (GES-007 DC-01..05); **flagged OD-16** with a recommendation to omit in favor of weekly/seasonal. |
| Leaderboards as loser-shaming / esports culture | PN-KB-006 §5, PN-KB-004 §4 | Constrained (GES-012: competitive-only, no bottom-shaming, friend/community-scoped preferred). |
| Referrals as viral growth-hacking | PN-KB-002 §2, PN-KB-006 §4 | Constrained (GES-016: activation-gated, group-oriented, no contact spam). |

These are the economy's inherent hazards; the library resolves each by rule, and none silently overrides a Knowledge Base principle. The Project Owner should be aware these tensions will recur in live-ops and the constraints must be *held*, not eroded for engagement metrics.

### 4.2 Economy systems requiring future Technical Architecture support

Flagged for the TAS (do not build before it exists):
- **Server-authoritative economy ledger** (PP, XP, entitlements) — the trust foundation (PN-GOV-001 §3.5).
- **Entitlement evaluation service** (GES-013) — the access-decision engine every game consumes.
- **Configurable policy engine** (GES-014) — runtime-editable commerce/access policies.
- **Anti-fraud/abuse detection** (GES-017) — signals, thresholds, ring/bot detection; also needs the Security Spec.
- **Idempotent reward distribution** (GES-011) — exactly-once grant semantics.

### 4.3 New Admin Dashboard capabilities required

GES-019 defines an **economy-operations console (ADM-E01..E15)** that substantially exceeds the current PRS admin requirements (FR-ADM-001..006) and the Blueprint's Admin sketch (PN-BP-001 §4). Required new admin capabilities: pricing/access policy editor, paywall master toggle, promotion scheduler, reward/XP multiplier controls, season activation/reset, manual PP/entitlement grants, refunds/compensation, bonus events, and **emergency economy controls** (freeze/rollback during an exploit). **Recommendation:** these belong in the future **Admin Platform Specification**, and several warrant new PRS admin requirements when Stage-3 economy work is scheduled.

### 4.4 Unresolved owner decisions (new, extending PRS OD-1..7 and GDS OD-8..14)

| New OD | Decision | Recommendation |
|---|---|---|
| **OD-15** | Do XP & player levels exist at all? | **Prefer omission** — use achievements + titles + PP; if adopted, GES-003 constraints are mandatory. |
| **OD-16** | Do daily challenges exist? | **Prefer omission** — use weekly/seasonal; if adopted, must be streak-free and group-only (GES-007). |
| **OD-17** | Should leaderboards be friend/community-scoped only, or also global? | Lean friend/community-scoped, positive-only (GES-012 §3). |
| **OD-18** | Does prestige exist? | Defer (vertical progression, PN-KB-009 §2) — folded into OD-15. |
| **OD-19** | Is Party-Point *expiry* ever enabled? | Default **no expiry** (GES-002 PP-07); enable only with explicit justification. |

**Pre-existing decisions this library depends on:** OD-1 (business model — GES-014 is model-agnostic pending it), OD-5 (analytics/privacy — GES-020 gated by it), OD-6 (tournament prize posture — GES-010 TR-04).

### 4.5 Recommended amendments

- **PRS:** when Stage-3 economy work is scheduled, add requirements for the entitlement system, the policy engine, and the expanded admin economy controls (GES-019) — the PRS currently under-specifies these.
- **Risk Register (PN-GOV-010):** consider a platform risk that economy live-ops could erode the anti-solo/anti-grind constraints under growth pressure — mitigated by the GES-001 firewall and the OD-15/16 flags.
- **No Constitution/KB/Blueprint amendment required** — the economy fits within them; the tensions are resolved by constraint, and the new capabilities are additive.

### 4.6 Consistency statement

This GES library is internally consistent and consistent with the Constitution, Knowledge Base, Blueprint, PRS, and GDS. Every document cross-references its governing sources (no second source of truth, PN-GOV-004 §1.2). No prices, subscriptions, or one-time purchases are hardcoded anywhere — the entire commerce layer is configurable policy over an entitlement model (Directive 007 mandate satisfied). The four inherent economy tensions are resolved by explicit rule, and five new open decisions (OD-15..19) are surfaced for the Project Owner — **not silently decided.** No Technical Architecture, payment integration, or individual game specification was written, per the directive's stop instruction.

## 5. What Happens Next

1. Project Owner reviews/approves this library (Review → Active).
2. Project Owner decides OD-15..19 (and the pre-existing OD-1/5/6 that the economy depends on).
3. The economy is not built until Stage 3 and until the Technical Architecture, Admin Platform, and Security specs provide its foundations (§4.2–4.3).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial GES index & Final Review under Directive 007. 22 docs; entitlement-driven, no hardcoded prices; 5 new open decisions (OD-15..19) surfaced. |
