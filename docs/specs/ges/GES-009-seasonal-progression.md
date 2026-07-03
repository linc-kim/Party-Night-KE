| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-009 | Seasonal Progression | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The rules for seasons — time-bounded content/reward periods that give the app a reason to be reopened *by a group* between gatherings, without violating offline-content-persistence or anti-solo principles.

**Related docs:** PN-KB-009 §7 (live-ops philosophy), PRS-015 §CNT-007 (offline persistence), GES-004 (seasonal achievements), GES-019 (admin season controls), GES-018.

---

## 1. What a Season Is

A season is a **time-bounded theme** (e.g., a holiday event, a cultural celebration) with its own limited-time challenges (GES-008 cadence), cosmetic rewards (GES-005), and seasonal achievements (GES-004). Seasons are a live-ops tool to keep the platform fresh (PN-KB-009 §7) — for *groups*, not to build a solo daily-login habit.

## 2. Rules

| ID | Rule |
|---|---|
| SEA-01 | Season content and rewards are group-oriented; no season introduces a solo-streak mechanic (OOS-07). |
| SEA-02 | **Content/rewards earned during a season persist permanently** — once a player earns a seasonal cosmetic/achievement, it is never revoked when the season ends (PN-KB-009 §7, NFR-OFF-002, ACH-05). |
| SEA-03 | Any seasonal content marked offline-available, once downloaded, keeps working offline after the season closes (PRS FR-CNT-007). Seasons never retroactively break previously-available content. |
| SEA-04 | Season activation, duration, reset, and reward configuration are admin-controlled at runtime without deployment (GES-019, FR-ADM). |
| SEA-05 | A season "reset" clears the *active* seasonal track for the next season; it never removes already-earned rewards (SEA-02). |
| SEA-06 | Seasons never gate access to a previously-free game or feature (PN-BP-001 §9). |

## 3. Season Reset Semantics (important)

"Reset" is a frequent source of user harm in seasonal systems. Party Night's rule: a reset **starts a new season's fresh track**; it does **not** wipe a player's earned cosmetics, achievements, Party Points, or content. Anything a player earned is theirs permanently (SEA-02). The only thing "reset" affects is the *current-season progress bar*, which starts over for the new theme.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial seasonal progression spec under Directive 007. |
