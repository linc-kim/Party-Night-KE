| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-022 | Content Pack Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** How a game's content (decks, word lists, questions) is structured, tiered, and packaged. Design rules only — the delivery pipeline is PRS/Blueprint territory.

**Related docs:** PRS-015 (content management), PN-KB-005 §5 (content taxonomy), PN-KB-009 §3/§7, GDS-023 (localization), GDS-024 (difficulty).

---

## Mandatory Content Rules

| ID | Rule | Source |
|---|---|---|
| CN-01 | Content is organized into packs classifiable by intensity tier (Family/Moderate/Spicy/18+), cultural/regional identity, and theme. | PRS FR-CNT-001, PN-KB-005 §5 |
| CN-02 | Every content item carries an intensity rating that drives gating; 18+ content is reachable only through the consent flow. | PRS FR-CNT-002, PN-GOV-019 §1 |
| CN-03 | Bundled content is offline-available after first load; on-demand packs, once fetched and offline-marked, persist offline permanently (never remotely revoked). | PRS FR-CNT-003/007, NFR-OFF-002 |
| CN-04 | Content items carry stable ids and a shared metadata shape so a game's deck-builder consumes them uniformly (single source of truth). | PN-GOV-004 §1.2 |
| CN-05 | Cultural content meets the "deep and specific" standard — never literal translation or generic pan-regional filler. | PN-KB-009 §3, GDS-023 |
| CN-06 | Content is developer/operator-authored for the foreseeable future; code-level user plugins are out of scope. | OOS-05, PN-KB-009 §4 |

## Content-as-Moat Principle

The platform's real differentiator is culturally-fluent content (the Kenyan Sheng/culture catalog), not code (established by the engineering audit and PN-KB-005). Content standards therefore protect *authenticity and depth* as first-class quality attributes — a shallow or generic content pack is a quality failure, not merely a small pack.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial content pack standards under Directive 006. |
