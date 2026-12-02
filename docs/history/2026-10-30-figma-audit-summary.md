# Figma audit (30 Oct 2026): summary

Read-only audit of the Design_System_2025 file (`hj002FBlsQtoNLFJjPhwd8`) and the product files, done before v1 was built. It is the evidence behind the colour, type and component decisions in /DECISIONS.md. This page condenses it. The full working audit (component-by-component values and per-node token lists) is kept in the Claude project "CoverSure - design system" (`claude/figma-audit-2026-10-30.md`).

## Files covered
- **Design_System_2025** components: Button, Add pill, Links, Icon button, Tabs/chips, Checkbox/radio, Toggle, Header, Popover/bottom sheet, Overlay, Tooltip, Notification banners, Toast, Risk/Coverage gauge, Icons (Phosphor 2.1).
- **Screens A:** Super top-up, AMJ product design (CoverRisk questionnaire), Buy policy, Share policy, AI video onboarding.
- **Screens B:** Gift & Vouchers.
- **Screens C:** JFM_2026_Product_Design_Projects (partial: 5 nodes not read because of the Figma call limit).
- **Screens D:** Subscription, Paid advisor, Motor buying, Home redesign 2025 (partial: Motor 8269:67990 and Home 40000099:623 not read).
- DS node `1430:13724` was not found in the file.

## Main findings
1. **Colour token sprawl.** 10+ parallel colour namespaces (`colour/`, `Colour/`, `Colors/`, `color/gray/`, `gray/cs-`, `brand/cs-blue-`, `Design system/` (Tailwind), `Flowkit/`, `primary_blue/`, `Red/`, `Yellow/`, `Neutral/` and loose names). Screens bind the legacy `colour/…` copies, never the canonical `Colors/…`.
2. **Brand blue #1E56FF has 6–8 names**, plus competing off-DS ramps (`brand/cs-blue`, `primary_blue`, `secondary colour blue` #0032C8).
3. **Five "blacks"** for text: #16181D, #070C1A, #000000, #111928 (TailGrids), #1D1F21 (header and sheet titles), plus #010918 and #111621.
4. **Extra greens and reds:** #0EB26E / #0DA264 / #059669 / #45F547 alongside DS #29CC6A / #127F33; Material #D32F2F and Tailwind #DC2626 alongside DS #D72727 / #EF4444.
5. **Fonts:** DM Sans dominates, but Poppins (sheets, dropdowns, home), Manrope (Buy policy, Subscription, Paid advisor) and SF Pro are still attached in places.
6. **Text styles:** mostly unbound text; duplicates by case (`Heading/16/Bold` vs `heading/16/bold`, `Heading/18/Bold` with a different line height); a style named `15px` that is 14 Bold; a second naming system (`Headers/H3`, `Body_Regular/*`).
7. **Shadows:** 8 ad-hoc effect styles (action card ×3, KYP, Vehicle, card, portfolio); the DS Shadows 1–6 are never used.
8. **Imported kits left in:** TailGrids checkbox, toggle (#3758F9 blue) and tooltip; Flowkit colours.
9. **Duplicate components:** two CaretRight / X / Sparkle / CheckFat masters; two tab definitions; three selection controls; popover title, close and CTA rebuilt as detached layers in every sheet.
10. **Missing states:** buttons and links have no hover, pressed, disabled or loading states.
11. **Messages:** banner radius 8/12/16, padding 8/11/12 and line height 1.2/1.3/1.36 all vary by type.
12. **Semantics:** the overlay scrim uses a text token; the gauge says "moderate risk" for every score, and "Risk" vs "Coverage Score" flips the meaning of the direction.
13. **Primary CTA colour** switches between blue and black for the same "next step" role across flows.
14. **Two bottom-nav designs** on home screens; two device widths (360/375 vs 412).

## Recommendations that were adopted
- One text black: #16181D (others retired). See DECISIONS.md.
- Midnight #001965 and Royal #0032C8 added as navy tokens.
- DS file wins over product screens (later refined: the newest final designer-built work wins).
- Later (2.0.0): copy Figma values exactly instead of normalizing them.
