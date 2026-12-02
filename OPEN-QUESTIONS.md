# Open questions and to-do

## Needs a decision from Dhanesh
1. **Claims Pass:** which boards are final? The Mobile canvas (1 Dec) has Original / DS v1 / Type + motion / Type + motion v2 / Storyboard; the PRO canvas (30 Nov) has Versions 1–8 and Saloni's experiments. Wireframe boards are excluded either way.
2. **Input fields across final designs:** Home `cs-field` / `cs-field-rich` (the 2.4.0 standard) vs the plain outlined field (Critical Illness), the underline name input (Onboarding) and the filled grey 56px field (Login). One winner, or named variants?
3. **Primary button across final designs:** system 56/48px radius 8, 14px text vs Cyber 13px text vs Onboarding 54px pill (radius 27) vs Login 50px radius 12. One winner, or named variants?
4. **Hidden field states in the Home flow CSS:** amber warning and grey disabled on a filled field, the green valid tick in `cs-field-rich`, and the red ring on an unfocused filled error field never show (later rules override them). Should any of them show?
5. **"CoverSure Design System v1" artifact in Claude** is still the rejected v1. Overwrite it with the current system, or create a new Design System artifact?
6. **Sounds:** listen to the 18 cues on the docs Sound page and name any to swap.
7. **Figma "CS Components v1" page** holds normalized copies. Delete or rebuild it?
8. **Proposed components (2.7.0):** sign off, change or drop the skeleton (`cs-skeleton`) and wait steps (`cs-wait`).
9. **Accessibility changes you'd see:** 50% secondary text → #5C5D61; tertiary #8A8B8E → #737477; gauge numbers in text colour; darker field border and toggle tracks; white text on light fills; faded date strip; small targets. Approve each, or keep the Figma values.
10. **Button label casing:** final screens mix Title Case ("Buy Now", "See My Premium") and sentence case ("Go to home", "Got it"). Proposed: sentence case everywhere.
11. **Short cover format:** most final screens write ₹30L; a few write ₹20 L or ₹5 lakh. Align them to ₹30L in chips and tiles and "₹30 lakh" in sentences?

## To build once decided
- The four final Claude designs not yet in the system: Cyber Insurance Flow, Critical Illness · Policy holder, CoverSure Onboarding Flow, Login + policy health check (details in docs/history/design-system-v2-notes.md).
- Home page "buy section" V1 designs (JFM › Buy insurance 4278:71886: floating buy section, customised buy section, coverage-score variant).
- Other new CI / PA / HE screens (quote listing, insured details, PED popovers, payment states) can reuse the Cover journeys components.

## Known gaps
- Accessibility: 24 WCAG 2.1 AA issues from the 9 Nov audit are still open (docs/history/2026-11-09-accessibility-audit.md).
- Raster art (3D illustrations, logos, photos, avatars) outside the Home flow are `cs-art` placeholders; they need exports from Figma. Cover-card background blobs are CSS approximations.
- Checkbox styles 3–5, blurred ellipses, and the hero ring, grain, arcs and rays on the Home screens are approximated; exact versions need SVG exports.
- `seal-check` icon missing (`shield-check` used for now).
- DS radio masters 45:4292 / 45:4294 can't be read via the Figma API; refs came from instances.
- Figma audit gaps: JFM nodes 9563:37775, 7990:48297, 8676:42395, 10531:52992, 10375:48827; Motor 8269:67990; Home redesign 40000099:623.
