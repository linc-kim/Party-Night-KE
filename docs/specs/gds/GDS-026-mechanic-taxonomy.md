| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-026 | Mechanic Taxonomy | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Classify the mechanics catalogued in GDS-005 into families, so a game designer can reason about mechanics by type and so new mechanics slot into a coherent structure.

**Related docs:** GDS-005 (the mechanics themselves), GDS-006 (engines that realize them), GDS-025 (game taxonomy).

---

## Mechanic Families

| Family | Mechanics (GDS-005) | Realizing engine (GDS-006) |
|---|---|---|
| **Content Delivery** | M-01 Prompt Card Deck | E-03 Prompt Card |
| **Turn & Structure** | M-02 Turn Rotation, M-10 Team Rotation | E-02 Turn |
| **Time Pressure** | M-03 Countdown Timer, M-09 Reaction/Speed | E-01 Timer |
| **Secret Information** | M-04 Hidden Role, M-06 Hold-to-Reveal | E-05 Hidden Role |
| **Collective Decision** | M-05 Voting, M-12 Preference Vote | E-04 Voting |
| **Knowledge / Judgment** | M-07 Judged Guess, M-08 Act-and-Guess | E-06 Trivia (M-07); E-01/E-02 (M-08) |
| **Consequence** | M-11 Elimination | (game logic + E-02) |
| **Safety** | M-13 Safe-Word / Escape Hatch | (platform safety, PRS FR-SAF) |

## Mechanic Family → Design Consequences

- **Secret Information** mechanics carry the strongest leak-safety constraint (never expose to other players or spectators — NFR-SEC-005, GDS-020).
- **Time Pressure** mechanics carry the latency constraint (never wait on animation — GDS-014 SC-06).
- **Collective Decision** mechanics carry the tie-handling requirement (GDS-002 §3.3) and, when competitive, server-tally authority.
- **Safety** mechanics are mandatory-when-applicable (18+) and never coercively penalized (PRS FR-SAF-004).

## Future Mechanic Families (from GDS-005 modeled set)

| Family | Future mechanics | Capability status |
|---|---|---|
| Spatial | M-F3 Grid movement, M-F5 Pattern matching | offline-friendly; needs board/grid state model |
| Creative Input | M-F1 Drawing, M-F2 Word building | Drawing flagged as new capability (GDS-000) |
| Real-time Simulation | M-F4 Ball physics, M-F7 Simultaneous action | flagged as new real-time capability (GDS-000) |
| Strategic Resource | M-F6 Territory/resource | strategy expansion, flag for PRD |

A new mechanic must join an existing family or justify a new one. A mechanic whose family requires a platform capability not yet approved (Creative Input drawing, Real-time Simulation) cannot be used by a game until that capability is approved (GDS-000).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial mechanic taxonomy under Directive 006. |
