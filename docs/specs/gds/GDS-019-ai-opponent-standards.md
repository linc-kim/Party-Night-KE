| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-019 | AI Opponent Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Define the design rules for AI opponents/participants — **and, more importantly, to flag that AI opponents are a capability not in the PRS or Blueprint, and that they carry a real tension with the platform's core philosophy that the Project Owner must resolve before any game relies on them.**

**Related docs:** PN-KB-002 §2 (anti-solo-engagement — the tension), PN-KB-009 §6 (AI philosophy), PRS OOS-07, GDS-000 §Final Review.

---

## ⚠⚠ Capability & Philosophy Flag (read first)

AI opponents appear in this directive's required outputs, but they are **not specified in the PRS or the Platform Blueprint**, and they sit in direct tension with the platform's most consequential product principle:

> Party Night explicitly rejects optimizing for solo, single-player engagement (PN-KB-002 §2). The product's purpose is groups of real people having a good time together (PN-KB-001 §1).

An AI opponent, by definition, lets a person play *without other people*. Taken naively, "AI opponents" is a feature that converts Party Night into a solo game — the exact thing PN-KB-002 §2 rejects. **This cannot be resolved silently by this framework.** It is flagged in GDS-000 §Final Review as requiring an explicit Project-Owner decision, and it should not be built into any game until that decision is made.

## Conditional Design Rules (apply *only if* the capability is approved)

If the Project Owner approves AI opponents under a constrained scope, these rules bound them so they serve the mission rather than undermine it:

| ID | Rule | Rationale |
|---|---|---|
| AI-01 | AI participants exist to **complete a group game short a player** (e.g., a deduction game needs 5, only 4 humans are present) or for **brief practice**, never to enable an open-ended solo play loop. | Preserves group-first purpose (PN-KB-002 §2) |
| AI-02 | No game presents "play alone against AI" as a primary mode, and no retention mechanic (streaks, daily solo challenges) is built around solo-vs-AI play. | OOS-07, PN-KB-002 §2 |
| AI-03 | AI participation is always disclosed to the human players — an AI participant is visibly marked as such, never passed off as a human. | PN-KB-009 §6 |
| AI-04 | AI never has authority over safety-critical decisions (consent, age-gating, moderation). | PN-KB-009 §6, PN-GOV-019 §1 |
| AI-05 | In competitive/Party-Points contexts, AI participation is excluded or clearly non-ranked — an AI opponent never inflates or corrupts a human's competitive standing. | PN-GOV-001 §3.5, GDS-012 |
| AI-06 | If AI generates *content* (prompts, categories), it is disclosed as generated, not presented as curated/human-authored. | PN-KB-009 §6 |

## Recommendation

This framework's recommendation to the Project Owner: **defer AI opponents entirely** unless a specific, group-serving use case (filling out a deduction game short one player) is genuinely needed. If pursued, add a scoped PRS requirement first, constrained by AI-01/AI-02 above, so the capability enters the platform through the front door rather than as a philosophy-eroding side effect. Decision recorded as **OD-8 (new)** in GDS-000.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial AI opponent standards under Directive 006 — flagged as beyond-PRS and in tension with anti-solo-engagement; recommends deferral. |
