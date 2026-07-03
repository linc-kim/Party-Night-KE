| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-004 | Achievements | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The economy-side rules for achievements — categories, reward rules, and collection philosophy. Complements GDS-018 (per-game achievement integration); this is the platform-wide catalogue view.

**Related docs:** GDS-018, GES-005 (badges/titles as achievement rewards), PN-KB-005 §6, PN-KB-006 §5, GES-001.

---

## 1. Achievement Philosophy

Achievements are the platform's **preferred progression system** (GES-003 §3): they celebrate *specific things a group accomplished together*, which aligns with Party Night's soul far better than an abstract level number. An achievement should read like a story from a good game night, not a grind milestone.

## 2. Categories

| Category | Example intent | Constraint |
|---|---|---|
| **Social / Group** | "Completed a full Mafia game with 8+ players" | The core category — celebrates the table (PN-KB-006 §5). |
| **Competitive** | "Won a tournament match" | Server-authoritative (GDS-018 ACH-02); never shames losers. |
| **Collection / Content** | "Played every game in the Party Pack" | Encourages breadth, not grind. |
| **Seasonal** | Event-tied, time-limited (GES-009) | Available during a season; earned achievements persist after (never revoked, NFR-OFF-002 spirit). |
| **Hidden** | Discovered by doing something unexpected/delightful | Surprise/delight, never a solo-grind trap; disclosed once earned. |
| **Sportsmanship** | "Recognized as a good teammate/host" | Reinforces positive-sum behavior (PN-KB-006 §5). |

## 3. Rules

| ID | Rule |
|---|---|
| ACH-01 | Achievements reinforce group play; no achievement rewards solo daily-open streaks or solo grind (OOS-07, GDS-018 ACH-01). |
| ACH-02 | No achievement is earned for another player's failure or shames a co-participant (PN-KB-006 §5). |
| ACH-03 | Competitive achievement state is server-authoritative (GDS-018 ACH-02). |
| ACH-04 | Achievement rewards (PP, badges, titles) are configurable policy (GES-019), never hardcoded. |
| ACH-05 | Seasonal/limited achievements, once earned, persist permanently; they are never revoked when the season ends. |
| ACH-06 | No achievement creates pressure that makes casual/opt-out play feel scored (GDS-018 ACH-04, PN-KB-004 §4). |

## 4. Collection Philosophy

Completion is celebrated but never coerced. There is no "you must collect them all" pressure, no daily achievement-nag, and no penalty for ignoring achievements entirely. A player who never looks at achievements has lost nothing (GES-001 §4 — the economy never crosses the firewall into casual play).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial achievements spec under Directive 007. |
