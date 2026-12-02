# CoverSure Design System v1: build notes (30 Oct 2026)

> Historical record. v1 was later rejected by the designer and replaced by 2.0.0 (see CHANGELOG.md and design-system-v2-notes.md).

## Deliverables
- Figma (Design_System_2025, hj002FBlsQtoNLFJjPhwd8):
  - Page "CS Components v1" holds Button (30 variants), IconButton, Chip, Tag, Input, Banner, Toast, Tooltip, Header, Card / Policy and BottomSheet.
  - Collections: CS Primitives (57), CS Semantic (62, aliased to the primitives), CS Dimensions (space + radius).
  - Effect styles CS/shadow-*, and a new text style body/14/regular.
- Reference page: "CoverSure Design System v1" artifact (a separate page; the older org "Coversure Design System" page was left untouched).
- Code: coversure.tailwind.js, coversure-tokens.json, coversure-tokens.css.
- **Tailwind-style stylesheet (added 30 Oct):**
  - `coversure.css`: about 632 utilities plus `cs-*` components. Link the file and use it, no build step.
  - Class names are unprefixed and Tailwind-style: `bg-brand`, `text-primary`, `text-heading-16-bold`, `p-4`, `gap-2`, `rounded-md`, `shadow-md`, `cs-btn cs-btn--primary cs-btn--l`.
  - The Tailwind/NativeWind preset (coversure.tailwind.js) produces the same class names.
  - A "CoverSure UI" docs artifact provides search, copy buttons, swatches, type, spacing, components with snippets, and an example screen.

## Decisions
- When a screen and the Design_System_2025 file disagree, the DS file wins.
- Text black is #16181D (grey-1200). #070C1A, #000, #111928 and #1D1F21 are retired.
- Midnight #001965 and Royal #0032C8 were added from the brand guidelines.
- Banner types are unified: radius 12, padding 12. Off-palette colours were replaced with status tokens.
- Class naming has no prefix (user's choice). Spacing steps follow Tailwind (1 = 4px). CSS variable names match the Figma code syntax (`var(--text-primary)`).

## Audit gaps (Figma rate limit)
- JFM 2026 nodes not read: 9563:37775, 7990:48297, 8676:42395, 10531:52992, 10375:48827.
- Motor 8269:67990 and Home redesign 40000099:623 were not read.
- DS node 1430:13724 was not found.

## Top inconsistencies found
- 10+ parallel colour naming schemes. Screens use the legacy `colour/` names, and brand blue has 6–8 names.
- Five different blacks in use.
- Extra greens #0EB26E / #059669 and Material red #D32F2F alongside the DS colours.
- Other fonts still attached in places: Poppins (sheets, home), Manrope (Buy policy, Subscription, Paid advisor), SF Pro.
- Duplicate text styles (Heading/16/Bold vs heading/16/bold), and a style named "15px" that is actually 14.
- One-off card shadows; the DS Shadows 1–6 are never used.
- Checkbox, toggle and tooltip are TailGrids imports. The gauge copy says "moderate risk" at every score.
