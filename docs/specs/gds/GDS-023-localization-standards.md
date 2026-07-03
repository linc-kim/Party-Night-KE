| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-023 | Localization Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** How games and content localize/expand to new markets — the design rules that keep cultural specificity a feature, not a thing diluted away.

**Related docs:** PN-KB-009 §3 (internationalization philosophy), PRS FR-CNT-005, GDS-022.

---

## The Core Localization Conviction

Kenya-first design is a **feature, not a limitation to correct** (PN-KB-009 §3). Expansion to a new market means new, locally-authored, deep-and-specific content built to the same standard as the Kenyan catalog — **never** a literal-translation pass over existing content, and **never** a "neutral" pan-regional pack designed to offend no one and delight no one.

## Mandatory Localization Rules

| ID | Rule | Source |
|---|---|---|
| L10N-01 | New-market content is locally authored to the "deep and specific" standard; literal translation of existing content is not shipped as localization. | PN-KB-009 §3, PRS FR-CNT-005 |
| L10N-02 | A game's spec identifies which content is culture-specific vs. culture-neutral (GDS-002 §8.3), so localization scope is explicit. | GDS-002 |
| L10N-03 | UI framing (labels, structure) may be translated conventionally; *cultural content* (slang, references, personalities) is re-authored, not translated. | PN-KB-009 §3 |
| L10N-04 | A future market's pack should feel as native to that audience as the Kenyan catalog feels to Kenyans — built with the same care, not by subtracting specificity. | PN-KB-009 §3 |

## Recommendation to Game Specs

Design games so that *mechanics* are culture-neutral and *content* carries the culture. A charades mechanic is universal; the word list is where Kenya (or Nigeria, or the diaspora) lives. This separation makes each new market a content project, not a re-engineering project (NFR-SCALE-003).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial localization standards under Directive 006. |
