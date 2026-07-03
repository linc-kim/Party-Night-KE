| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-009 | Platform Requirements | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Structural, platform-wide functional requirements (code `PLT`) that are not owned by any single game or domain — the layering, module boundaries, and registry rules that make everything else buildable.

**Related docs:** PN-BP-001 §5 (layer model), §6 (shared systems), PN-GOV-004 §1, PN-GOV-013 (directory structure).

---

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-PLT-001 | The platform shall maintain a single authoritative game registry defining each game's id, name, icon, accent, player range, intensity, route, settings schema reference, and deck-builder reference; all surfaces shall consume it rather than declaring game metadata independently. | 1 | C | PN-GOV-004 §1.2, PN-BP-001 §4, RISK-004 |
| FR-PLT-002 | Route definitions shall derive from or be validated against the game registry such that no game can be present without a reachable route and no route can reference a non-existent game. | 1 | C | Audit (Impostor missing-route bug), FR-PLT-001 |
| FR-PLT-003 | Each game shall be a self-contained module; a game module shall not depend on another game module's internals. | 1 | C | PN-GOV-004 §1.1, PN-BP-001 §5 |
| FR-PLT-004 | Shared behavior recurring across games (timers, turns, voting, roles, scoring) shall be provided by shared systems, not re-implemented per game, once the extraction trigger (Rule of Three) has fired for that behavior. | 1 | C | PN-BP-001 §6, PN-GOV-004 §1.3 |
| FR-PLT-005 | A layer shall depend only on layers below it in the platform layer model; sideways dependencies between modules at the same layer and upward dependencies shall not exist. | 1 | C | PN-BP-001 §5 |
| FR-PLT-006 | Game logic shall be expressed transport-agnostically such that the same logic can be driven by local dispatch (offline) or networked, server-validated dispatch (online) without a parallel reimplementation. | 1/2 | C | PN-BP-001 §9 (canonical offline/online constraint) |
| FR-PLT-007 | Design tokens (colors, typography, spacing) shall have a single authoritative definition consumed across the app; components shall not hardcode values that have a token. | 1 | H | PN-GOV-005 §6, PN-GOV-004 §1.2 |
| FR-PLT-008 | Adding a new game shall require changes only within the new game's own module plus its single registry entry. | 1 | C | VO-05, NFR-SCALE-001 |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial platform requirements under Directive 005. |
