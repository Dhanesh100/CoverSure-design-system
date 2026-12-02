# CoverSure UI 2.x: build notes (updated 2 Dec 2026)

> Working notes kept in the Claude project "CoverSure - design system", copied here as the shareable record. Decisions are collected in /DECISIONS.md, releases in /CHANGELOG.md, open items in /OPEN-QUESTIONS.md.

## Why v2
The designer (Dhanesh) rejected v1/v1.1 because the components didn't match his Figma and looked amateur: wrong font sizes, spacing, colours, placement, shadows and gradients. v1 had normalized his values (unified radii, snapped paddings, swapped icons) and built cards from notes. **Rule from now on: copy Figma values exactly, never normalize, and verify every component against a Figma screenshot.**

**Rule (25 Nov 2026): never add anything to the design system from wireframes.** Only final, hi-fi designs are source material.

## How v2 was built
- Exact specs and the raw Figma codegen came from the DS file hj002FBlsQtoNLFJjPhwd8 (cards from the product files).
- Five parallel rebuilds: controls, feedback/header, sheets, cards A, cards B. Each one rendered its components with Playwright, compared them with the Figma screenshot (mean pixel diff mostly 1–7; the rest is art placeholders), and iterated.
- The input field was rebuilt from the input/* variables (diff 1.8). Replaced in 2.4.0 by the Home flow fields (see below).
- Everything was merged into coversure.css. A regression check confirms the merged CSS renders identically to each area's verified CSS. The only differences are the `cs-art` placeholder hatching, and the minified file renders the same as the full one.
- Icons: Phosphor 2.1 (94 icons; regular, light, bold, fill), with the same class names as @phosphor-icons/web.
- Fonts: DM Sans with "opsz" 14, as in Figma. Poppins where Figma uses it (option titles, dropdown items, answer cards), and Montserrat 900 and Rock Salt in the promo sheets and cover card.

## 2.1.0 (1 Nov 2026): Home and Cyber insurance
- **Home insurance** comes from Figma JFM_2026_Product_Design_Projects (x1YQ5nU9BirfL1IW8CHd20), page "Home insurance" 4103:27282. It is a lead journey, not a quote flow:
  - Screens: owned property form 4103:27284, rented property form 4103:27517, schedule advisor call 4103:28087, call scheduled 4103:27852, and the Buy grid with the Home tile 4103:28997.
  - 23 new components, each checked against Figma: journey hero, property type selector, amount field, form card, large button, trust footer, expert banner, date strip and slot grid, assurance notes, success title, tips card, CoverRisk banner, Buy tiles and grid, feature section.
  - The schedule-call hero in Figma says "Term Insurance". The code keeps that copy and it is flagged.
- **Cyber insurance**: none of the shared Figma files has cyber screens. Examples are composed only from Figma-matched components with cyber copy and labelled "Composed from matched components". Prices and plan amounts in them are sample copy.

## 2.2.0 (3 Nov 2026): latest Figma updates
- Change check: all 163 source nodes from 2.0/2.1 were re-read in Figma (metadata + screenshots where sizes differed). None changed.
- New designs found: the newest buying journeys in JFM page "CI, PA and hospital expenses cover buying journey" (3246:15060; node ids 8968–10186, i.e. newer than the Home insurance page). Same pattern is used in Super Top-up (te3moniMyhilQ0iPcM2lz1).
- New **Cover journeys** docs page (Products), 9 components + 2 screens, matched to Figma: lead form "member and medical details" 9045:12953 (diff 4.7) and critical illness landing 10186:44917 (diff 5.2). Classes: `cs-flow-screen`, `cs-header--journey`, `cs-header--landing`, `cs-statusbar--compact`, `cs-q-title`, `cs-input-box`, `cs-note`, `cs-answer`, `cs-cta-dock`, `cs-cta`, `cs-cover-hero`, `cs-cover-card`, `cs-cover-note`. Screens are 412 wide (Home screens are 360).
- Designer feedback (artifact comment on the cyber lead form, 3 Nov): "this one is older, update is with new". Decision: the blue Home-insurance hero is the older journey style; new lead forms use the Cover journeys layout. Cyber lead form moved to it, and a cyber landing was added.
- Docs artifact (same URL), playground (194 examples) and repo zip coversure-ui-2.2.0 updated.

## 2.3.0 (9 Nov 2026): final Home insurance flow
- Designer feedback (artifact comment on the Home form card, 8 Nov): update Home insurance to the new buying journey designed in Claude. Source: the "Home Insurance Flow" artifact.
- Ported 1:1 by script: screens taken from the flow's DOM after its script ran (sample data and states filled), CSS renamed only: `#scr-<s>` → `.cs-hi-<s>`, classes → `cs-hi-<s>__<cls>`, ids → `cs-hi-<id>`, keyframes → `cs-hi-<k>`, images → `assets/home-insurance/`. Every screen and sheet renders pixel-identical to the flow (diff 0.0; landing 0.02 and in-progress 0.9 are running animations).
- Docs: Products › Home insurance = 9 screens, 6 sheets, empty policy-holder screen, 24 pieces (40 examples). Old blue-hero lead form moved to "Home insurance · older lead form" (superseded; CSS kept for Buy-grid tiles reused by cyber).
- Images: 92 files in assets/home-insurance.
- coversure.css is now ~534 KB unminified (the flow adds ~165 KB).

## 2.4.0 (25 Nov 2026): Home flow pieces become the shared components
- Designer request: the input fields, title styling, selection chips and icons he built in the Home insurance flow should be reusable components and **replace** the older Design_System_2025 versions.
- Method: rename only. The flow's own CSS rules were moved out of the per-screen blocks into a shared block with general class names; declarations unchanged. A rule moved only when, after renaming, nothing in its selector was screen-specific; ID hooks became modifier classes (paired classes so specificity still wins). Verified: all 40 Home examples plus 14 state checks (focus, filled, error, selected) render **pixel-identical** to 2.3.0; the minified CSS renders identically too.
- Inputs (Forms › Input fields, replaces the old 56px field): `cs-field` (property-details field: floating label, helper, error), `cs-field-group`, `cs-field-rich` (policy-holder field: +91 prefix, age badge, calendar picker, dial-pad action, error line, `--date`), `cs-prompt` (question label + info button + hint), `cs-label-section`, `cs-caption` (`--rule`, `--first`, `__icon`), `cs-form-group`, `cs-form-section`.
- Selection (Actions › Chips & selection; Figma header chips and selection tab kept below): `cs-choice-chips` (`--icon`, `--lg` mint relation chips, `--scroll`, `--suggest`), `cs-option-tiles` (building age), `cs-option-cards` (building type), `cs-quick-chips` (floor), `cs-amount-chips` (cover amount with sliding indicator), `cs-line-tabs` (inclusions).
- Titles (Foundations › Typography, new "Title styles" table): `cs-title-display`, `-status`, `-page`, `-sheet`, `-card`, `-summary`, `-item`, `-header`, `-header-sub`, `cs-eyebrow-label`, `cs-subtitle`. 55 title elements in the Home screens now carry these classes; duplicate font declarations were removed from the screen rules.
- States shared by all: `cs-is-focused` (static focus for mockups, via `:is(:focus-within, .cs-is-focused)`, same specificity), `cs-is-filled`, `cs-is-error`, `cs-is-valid`, `cs-is-autofilled`, `cs-is-on`, `cs-is-active`; selected options use `aria-checked="true"`.
- Icons (Foundations › Icons): 34 line icons from the flow (24 grid, currentColor) in `assets/icons/line/`; 23 icon files in `assets/icons/` replacing 32 duplicate per-screen copies.
- Not documented because the flow's own CSS never shows them (later rules override): the field warning (amber) and disabled styles once a field is filled, the green valid tick in `cs-field-rich`, and the red ring on an unfocused filled error field (the red helper still shows). Values left as built; worth a design decision.
- Docs: 253 examples, 45 components, 151 icons; version label v2.4.0.

## Status check (1 Dec 2026): final designs not yet in the system
Designer confirmed these Claude designs are **final** and should go in. None of them is in 2.4.0/2.5.0.

| Final design | Built on | What it adds |
|---|---|---|
| Cyber Insurance Flow (23 Nov) | Home flow template: 854 of 972 CSS rules identical to Home | ~80 new rules: landing shield-SVG hero, 3D risk icons with shadow, 2-col coverage grid with tick icons, slide counter, blue "powered by" band; quotes: odometer number roll, 3-up 56px cover-amount chips with sliding indicator; mint 40px relation chips; new info bottom sheet. Replaces the composed cyber placeholder examples. |
| Critical Illness · Policy holder (23 Nov) | Home "insured" screen: 256 of 336 rules identical | ~70 new rules: plain outlined field (26 rules, 2-col name row, textarea, select, error), relation picker sheet, location line, pay-error toast + button shake. |
| CoverSure Onboarding Flow (24 Nov) | Separate code base (1,314 rules) | Login, OTP, name (underline input), add policy/Gmail, sync status a–e, birthday card, portfolio dashboard (blue card, member avatars), policy card carousel, risk check gauge, home states, policy story, no-insurance path. Pill buttons 54px / radius 27. |
| Login + policy health check (1 Dec) | Separate code base (1,047 rules, own `--cs-*` vars) | Phone field (56px filled grey), OTP, landing, policy/family/review steps, PRO pitch, gateway, loading, report, failed. CTA 50px / radius 12 plus the 56px/8 `btn-primary`. |
| Claims Pass (Mobile 1 Dec, PRO 30 Nov) | Design canvases | Not processed: both canvases hold many versions. Waiting for the designer to name the final boards. Wireframe boards (W*) are excluded either way. |

### Conflicts to settle before building (designer decision)
- **Input fields**: 2.4.0 made the Home `cs-field` / `cs-field-rich` the standard. The final CI screen uses a plain outlined field, onboarding an underline name input, and login a filled grey 56px field.
- **Primary button**: Home/system 56px or 48px, radius 8, 14px text. Cyber forces CTA text to 13px (Home is 14px). Onboarding uses 54px pill (radius 27). Login uses 50px radius 12.
- Each needs either one winner (others mapped to it) or documented variants.

## 2.5.0 (2 Dec 2026): Sound
See docs/history/2026-12-02-sound-2.5.0.md and SOUNDS.md.

## Open items
See /OPEN-QUESTIONS.md.
