| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-018 | Economy Balancing | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The long-term balancing philosophy for live operations — how the economy stays enjoyable, avoids grind, avoids pay-to-win, avoids reward inflation, and avoids progression stagnation, over years.

**Related docs:** GES-001 (philosophy), GES-002 (PP sources/sinks), GES-019 (the levers), GES-020 (the metrics), PN-KB-005, PN-KB-009 §7.

---

## 1. The Four Balancing Hazards

| Hazard | What it looks like | Countermeasure |
|---|---|---|
| **Grind** | Advancement requires repetitive, unfun effort | Progression paced for casual group play; no advancement requires farming (GES-003 XP-03, PROG-03); prefer achievements over level treadmills (GES-003 §3). |
| **Pay-to-win** | Money/currency buys competitive advantage | Structural ban — nothing purchasable affects competitive outcomes (PRS FR-PP-002, ENT/BT/XP rules). Not a balance dial; a hard rule. |
| **Reward inflation** | Rewards accumulate faster than sinks absorb them; currency becomes meaningless | Balanced sources vs. sinks (GES-002 §3-4); earn caps (PP-06/08); bounded event rewards (GES-010 §4). |
| **Progression stagnation** | Nothing left to earn; players plateau | Seasonal refresh (GES-009); new achievements/cosmetics via live-ops (PN-KB-009 §7); breadth challenges (GES-008 WC-04). |

## 2. Balancing Levers (all admin-configurable, GES-019)

Reward rates, XP curves (if any), multipliers, earn caps, sink costs, season cadence, promotional generosity. **All are runtime policy** — balancing is an ongoing live-ops activity done through configuration, never code deployment (Directive 007 mandate).

## 3. Long-Term Balancing Strategy

| ID | Principle |
|---|---|
| BAL-01 | **Tune from data, respecting privacy.** Adjust levers using aggregate economy metrics (GES-020), never behavioral surveillance (PN-GOV-019 §3). |
| BAL-02 | **Generosity over scarcity.** Party Night is a party — the economy should feel welcoming and celebratory, not stingy or anxiety-inducing. When in doubt, err generous (aligns with PN-KB-002 §1). |
| BAL-03 | **Stability over churn.** Avoid frequent disruptive rebalances that devalue what players earned; earned rewards are never retroactively nerfed in value in a way that feels like theft (SEA-02 spirit). |
| BAL-04 | **The firewall holds under all tuning.** No balancing change ever introduces economy pressure into casual/offline play (GES-001 §4). |
| BAL-05 | **Simplicity.** A comprehensible economy beats a mathematically optimal one — players should roughly understand how they earn things (mirrors GDS-001 §1 comprehensibility). |

## 4. The Enjoyment Test

Every balancing decision answers: *does this make playing together more joyful, or does it make the app feel like a job/casino?* The economy exists to add a little shared cachet to game nights (PN-KB-005 §8) — the moment it starts feeling like grind, obligation, or manipulation, it has failed its one job (GES-001 §1) and must be re-tuned.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial economy balancing philosophy under Directive 007. |
