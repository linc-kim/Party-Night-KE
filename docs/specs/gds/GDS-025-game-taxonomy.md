| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-025 | Game Taxonomy | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Classify every current and plausibly-planned game, providing the `Category` value a game spec selects (GDS-002 §1.5) and a structure that supports future expansion.

**Related docs:** PN-KB-005 §2-3 (game catalog + future taxonomy), GDS-026 (mechanic taxonomy), GDS-005 (mechanics).

---

## Classification Axes

A game is classified on multiple axes, not one — a game can be both "Social Deduction" and "18+". The primary axis is **Genre**; secondary axes are **Intensity**, **Player scale**, and **Device mode** (GDS-002 §1.6, §2).

## Genre Taxonomy

| Genre | Current games | Planned/expansion |
|---|---|---|
| **Prompt/Card Party** | Truth-or-Dare, WYR, NHIE, Do-or-Drink, Dare-or-Dare, Naughty | more themed prompt packs |
| **Social Deduction** | Mafia, Impostor | more hidden-role games |
| **Act & Guess** | Charades, Reverse Charades, Unajua Heads-Up | category/theme variants |
| **Trivia / Knowledge** | Kenya-Quiz, General-Quiz, Bible-Trivia | more regional/topic quizzes |
| **Team Word-Race** | Kenya-at-50 | more team describe-games |
| **Reaction / Speed** | 5-Second-Rule | rapid-fire variants |
| **Board / Strategy** | (Ludo — built but unrouted, audit DEBT-009) | grid/board games — *strategy expansion, flag OD (PRD)* |
| **Word Building** | — | word/letter games (offline-friendly) |
| **Drawing** | — | *requires drawing capability — flagged GDS-005 M-F1 / GDS-000* |
| **Sports / Real-time** | — | *requires real-time capability — flagged GDS-005 M-F4/F7 / GDS-000* |

## Thematic / Pack Categories (cross-cut Genre)

From PN-KB-005 §5 and the directive's list — these are *content-pack framings* that can apply across genres:

| Category | Note |
|---|---|
| Icebreaker | low-intensity, first-meeting-friendly framing of existing genres |
| Church / Faith | Bible-Trivia exists; a faith-content framing (Family intensity) |
| Regional Packs | Kenyan (current), future Nigerian/Ugandan/diaspora — per GDS-023 |
| Adult Packs | 18+ intensity content, gated (PRS FR-SAF) |
| Anime / Fandom | speculative themed content packs; content-level only (OOS-05) |
| Seasonal / Event | live-ops themed packs (PN-KB-009 §7) |

## Expansion Rule

A new genre or category is added to this taxonomy by amending this document (Tier 2). A game must fit an existing genre or explicitly introduce a new one (with justification) — a game that can't be classified is a signal it may not fit the platform (GDS-001 §1). New genres requiring new *platform capabilities* (drawing, real-time) are gated by the capability flags in GDS-000.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial game taxonomy under Directive 006. |
