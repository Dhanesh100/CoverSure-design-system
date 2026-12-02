# Discussion log

Every working session on the CoverSure design system, oldest first: what was asked, what was decided, and what came out. Sessions happened in Claude (project "CoverSure - design system"). Decisions are also collected by topic in /DECISIONS.md.

---

### 29–30 Oct 2026 · Audit and v1
- **Asked:** create a design style and system for CoverSure from the existing screens and the Figma file Design_System_2025.
- **Done:** read-only audit of the DS file and product files ([summary](history/2026-10-30-figma-audit-summary.md)); v1 built in Figma ("CS Components v1" page, CS Primitives/Semantic/Dimensions collections) and in code (tokens, Tailwind preset, `coversure.css` with ~632 utilities and `cs-*` components, "CoverSure UI" docs page). [Build notes](history/2026-10-30-v1-build-notes.md).
- **Decided:** DS file wins over screens; one text black #16181D; navy tokens added; unprefixed Tailwind-style class names; spacing 1 = 4px; CSS variable names follow Figma code syntax.

### Late Oct 2026 · v1 rejected → 2.0.0
- **Feedback (Dhanesh):** v1/v1.1 components didn't match his Figma and looked amateur: wrong sizes, spacing, colours, placement, shadows, gradients. v1 had normalized his values.
- **Decided:** copy Figma values exactly, never normalize; verify every component against a Figma screenshot. One central Tailwind/Material/HIG-style docs place with every variant so people copy instead of rebuilding. Host the CSS on GitHub + jsDelivr as one link.
- **Done:** 2.0.0 — every component rebuilt 1:1 from Figma in five parallel rebuilds, pixel-diffed against screenshots, Phosphor icons added, v1 approximations removed.

### 1 Nov 2026 · Home and Cyber insurance (2.1.0)
- Home insurance lead journey from JFM 2026 (23 components, 5 screens, each checked against Figma). Cyber had no Figma screens, so examples were composed from matched components and labelled.

### 3 Nov 2026 · Latest Figma updates (2.2.0)
- All 163 source nodes re-checked (no changes). New Cover journeys components from the CI / PA / Hospital expenses journeys.
- **Feedback (artifact comment):** "this one is older, update is with new" on the cyber lead form. **Decided:** the blue Home hero is the older journey style; new lead forms use the Cover journeys layout.

### 8–9 Nov 2026 · Final Home flow (2.3.0) and accessibility audit
- **Feedback (artifact comment, 8 Nov):** update Home insurance to the new buying journey designed in Claude ("Home Insurance Flow"). **Done:** ported 1:1, every screen pixel-identical to the flow; real images shipped.
- **Decided:** the final Home buying journey designed in Claude is the source for Home screens; the earlier lead form is kept as "older".
- WCAG 2.1 AA audit of 2.2.0: 24 issues (6 critical). [Audit](history/2026-11-09-accessibility-audit.md). Not fixed yet.

### 25 Nov 2026 · Home pieces become shared components (2.4.0)
- **Asked:** are Home and Cyber in the design system? Are the input fields and title styling from the Home flow in it?
- **Decided:** nothing from wireframes ever goes into the design system — only final designs. The Home flow's input fields, title styles, selection chips and icons **replace** the older Design_System_2025 versions as the shared components.
- **Done:** 2.4.0 by renaming only (no value changes), verified pixel-identical. Buy policy page wireframes (4278:71476) removed from the to-do list.
- **Asked:** is the system available inside Claude for future projects? → the CoverSure UI docs are current; the "CoverSure Design System v1" Design System artifact is still the rejected v1 (question to overwrite or create new is open).

### 1 Dec 2026 · Status of final Claude designs
- **Asked:** has the system been updated with the recent final designs? → No. Compared Cyber flow, CI policy holder, Onboarding, Login + policy health check and Claims Pass against 2.4.0 ([details](history/design-system-v2-notes.md#status-check-1-dec-2026-final-designs-not-yet-in-the-system)).
- **Open:** which Claims Pass boards are final; input-field and primary-button conflicts across the final designs.

### 2 Dec 2026 · Sound (2.5.0) and this repository
- **Asked:** add UI sounds to the design system. **Done:** 18 CC0 sounds, web player, React Native module, Sound docs page ([notes](history/2026-12-02-sound-2.5.0.md)).
- **Asked:** put all discussions, decisions, the design system and its updates in this GitHub repo so it can be shared with anyone, and update it every day when the design system changes. **Done:** this repository; daily sync scheduled (see README → "How this repo stays up to date").
- **Asked:** also work on haptics for the UIs. **Done:** 2.6.0 Haptics foundation, paired with every sound cue ([notes](history/2026-12-02-haptics-and-experience-2.6-2.7.md)).
- **Asked:** what else makes the product experience impactful, like sound and haptics? Eight areas were suggested: motion, waiting/empty/error states, UX writing, accessibility fixes, Indian formatting and languages, celebration moments, trust components, illustration library. **Decided:** add all 8. **Done:** 2.7.0.
