| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-016 | Accessibility Requirements | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Functional accessibility requirements (code `A11Y`) — the behavioral obligations that make the app usable by everyone in the room. The measurable conformance bar (WCAG level, legibility targets) lives in PRS-005 §5 (NFR-A11Y), cross-referenced here.

**Related docs:** PN-KB-008 §4 (accessibility philosophy), PN-GOV-004 §3 (baseline), PRS-005 §5.

**Framing:** Per PN-KB-003 §5 / PN-KB-008 §4, accessibility here is not abstract compliance — it is what keeps a party game from breaking down mid-round for a real person in a real room. Requirements are written to that standard.

---

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-A11Y-001 | Whose-turn-it-is, team membership, intensity, and correct/incorrect states shall each be signaled by at least one non-color channel (shape, position, icon, or text) in addition to any color used. | 0 | C | NFR-A11Y-002, PN-KB-008 §4 |
| FR-A11Y-002 | Every interactive control shall expose an accessible name usable by assistive technology. | 0 | C | NFR-A11Y-003 |
| FR-A11Y-003 | Content presented for reading at a distance (charades/word-reveal screens) shall be legible on a phone screen from across a room, meeting the NFR-A11Y-004 target. | 0 | H | NFR-A11Y-004, PN-KB-008 §4 |
| FR-A11Y-004 | Any information conveyed by sound or haptics shall also be conveyed visually. | 0 | C | NFR-A11Y-005, PN-KB-008 §5 |
| FR-A11Y-005 | Touch targets for primary actions shall meet platform minimum sizes and remain operable one-handed. | 0 | C | PN-GOV-004 §3, PN-KB-008 §3 |
| FR-A11Y-006 | Motion-based input shall always have an equivalent non-motion input path (on-screen buttons), and shall respect the motion-controls setting (FR-SET-003). | 0 | C | PN-KB-007 §5, FR-SET-003 |
| FR-A11Y-007 | The app shall respect the OS reduced-motion preference, providing non-animated equivalents for any animation that conveys state, without those animations ever adding latency to time-pressured moments. | 0 | H | PN-KB-008 §2, NFR-A11Y-001 |
| FR-A11Y-008 | Accessibility conformance (NFR-A11Y-001) shall be verified as part of the Definition of Done for any new or changed screen. | All | C | PN-GOV-011, PN-GOV-004 §3 |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial accessibility requirements under Directive 005. |
