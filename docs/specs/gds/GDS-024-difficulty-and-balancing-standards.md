| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-024 | Difficulty & Balancing Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** How games stay fair and fun across skill levels, player counts, and intensity — the balancing conventions a game spec applies.

**Related docs:** GDS-001 §4 (fairness), GDS-012 (competitive fairness), GDS-014 (scoring), GDS-002 §8.2.

---

## Mandatory Balancing Rules

| ID | Rule | Source |
|---|---|---|
| BAL-01 | A game is fun and fair across its full supported player-count range; behavior at min and max players is a required edge case (GDS-002 §9.2). | GDS-001 §4 |
| BAL-02 | Difficulty tiers (where present) use a consistent, transparent mapping (e.g., trivia easy/medium/hard → 1/2/3 points) shared across trivia games. | GDS-014 SC-05 |
| BAL-03 | Configurable difficulty/settings actually change play (no silent settings) and are honored at runtime. | PRS FR-SET-001/005 |
| BAL-04 | Balancing never relies on precision/timing motor skill as the differentiator (that's a design anti-pattern here, GDS-001 §5). | PN-KB-008 §3 |
| BAL-05 | Competitive balance is a hard requirement (GDS-012 CMP-03); casual balance targets "feels fair," the softer bar (GDS-001 §4). | GDS-012 |
| BAL-06 | Randomness (shuffles, role assignment) is fair and, where competitive determinism matters, uses a controllable/auditable source. | PRS NFR (testability), PN-GOV-017 §3 |

## Balancing Across Intensity

For games with intensity tiers (Truth-or-Dare, etc.), each tier must be internally coherent — a "Tame" deck stays tame, a "Spicy" deck escalates consistently. Mixing intensities within a tier, or a "Family" game surfacing Moderate content, is a balancing *and* safety failure (ties to PRS FR-SAF/FR-CNT-002).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial difficulty & balancing standards under Directive 006. |
