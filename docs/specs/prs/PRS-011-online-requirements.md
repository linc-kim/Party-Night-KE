| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-011 | Online Requirements | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Functional requirements (code `ONL`) for online-connected behavior that is not itself multiplayer-session mechanics (those are PRS-012). This covers the connectivity contract, the additive-layer guarantee, and graceful degradation. All Stage 2+.

**Related docs:** PN-BP-001 §9 (canonical offline/online relationship), PN-KB-003 §9, PRS-010, PRS-012.

---

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-ONL-001 | Online capabilities shall be strictly additive: enabling them shall never remove, gate, or degrade any capability available in the offline/guest experience. | 2 | C | PN-BP-001 §9 (canonical), VO-03 |
| FR-ONL-002 | The presence or absence of connectivity shall be detected and reflected to the user unobtrusively; loss of connectivity shall not interrupt an offline-capable activity in progress. | 2 | C | NFR-OFF-003, PN-KB-007 §5 |
| FR-ONL-003 | When an online-only action is attempted without connectivity, the app shall degrade to a clear "unavailable offline — here's what you can still do" state, never a blank or broken screen. | 2 | C | PN-KB-007 §5 |
| FR-ONL-004 | Online content fetched on demand shall be cached according to the content's offline-availability marking; offline-marked content, once fetched, follows FR-OFF-007. | 4 | H | PN-BP-001 §9, NFR-OFF-002 |
| FR-ONL-005 | Every online feature specification shall define its behavior for an offline/no-account player (including "unavailable, and that is acceptable because it is additive"); a spec lacking this shall not be approved. | 2+ | C | PN-BP-001 §9 (approval condition) |
| FR-ONL-006 | Server-authoritative values shall be the sole source of truth for anything of competitive or currency value; the client shall treat them as display-only. | 3 | C | PN-GOV-001 §3.5, NFR-SEC-003 |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial online requirements under Directive 005. |
