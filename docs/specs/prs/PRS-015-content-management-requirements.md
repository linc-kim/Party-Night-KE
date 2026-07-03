| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-015 | Content Management Requirements | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Functional requirements for content packs and content delivery (`CNT`) — the pipeline by which decks, word lists, questions, and themed/seasonal content reach players.

**Related docs:** PN-BP-001 §4 (Content Packs), §6 (Content Delivery), PN-KB-005 §5 (content pack taxonomy), PN-KB-009 §3/§7 (internationalization/live-ops), PN-GOV-019 §1 (content gating).

---

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-CNT-001 | Content shall be organized into packs classifiable by intensity tier (Family/Moderate/Spicy/18+), cultural/regional identity, and theme, consistent with the established taxonomy. | 0/4 | C | PN-KB-005 §5 |
| FR-CNT-002 | Every content item shall carry an intensity rating that drives its gating; 18+ content shall only be reachable through the consent flow (SAF). | 0 | C | FR-SAF-001, PN-GOV-019 §1 |
| FR-CNT-003 | Bundled content shall be available offline after first load; on-demand content packs (Stage 4+) shall be fetchable and, once fetched and offline-marked, shall follow FR-OFF-007. | 0/4 | C | NFR-OFF-001/002 |
| FR-CNT-004 | Content packs shall be versioned; updating a pack's content shall not require a full app deployment (Stage 4 pipeline). | 4 | H | PN-BP-001 §12, PN-GOV-014 |
| FR-CNT-005 | New regional/cultural content packs shall meet the "deep and specific" authenticity standard; literal translation of existing content or generic pan-regional packs shall not be shipped. | 5 | C | PN-KB-009 §3 |
| FR-CNT-006 | Content shall be authorable and publishable by authorized operators through the administrative capability without a code deployment (Stage 4). | 4 | H | FR-ADM-001/004, PN-BP-001 §12 |
| FR-CNT-007 | Seasonal/event content shall respect offline persistence: once earned/downloaded, it shall keep working after the event window closes. | 4 | C | PN-KB-009 §7, NFR-OFF-002 |
| FR-CNT-008 | Content is developer/operator-authored for the foreseeable future; user-authored game *content* (code-level plugins) is out of scope (OOS-05), while content-level community packs remain a future possibility gated by moderation (PN-KB-009 §4). | 4+ | M | PN-KB-009 §4, OOS-05 |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial content management requirements under Directive 005. |
