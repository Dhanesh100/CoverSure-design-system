# CoverSure UI 2.2.0 — WCAG 2.1 AA audit (9 Nov 2026)

Full report (Claude Doc, owner access): https://claude.ai/artifact/Ld5jkYsjfpBT3H3gjYke1J

Scope: coversure.css v2.2.0 + the 194 docs examples (34 components). Not Figma, not the shipped app.
Result: 24 issues — 6 critical, 11 major, 7 minor. Not AA-conformant yet. (No fixes have been applied since; status is still open.)

## Critical (fix first)
1. Checkbox is a `<label>` + spans, no `<input>`: not focusable or announced.
2. Toggle (button role=switch): no name, no aria-checked.
3. Option list: span role=radio nested in `<button>`, not focusable; "Disable state" option still active. Rebuild as radiogroup with real radios.
4. Input field examples (default/focused/error/disabled) have no `<input>`; only "Text input" example is correct.
5. `.cs-input-box__input` outline:0 and amount field: no focus style at all.
6. Score gauge / coverage numbers: #FBBF24 1.67:1, #3CE37C 1.68:1 (need 3:1). Use text-primary; colour on arc only.

## Major
7. 50% opacity secondary text (121 failing nodes, ~3.4–3.98:1) -> text-secondary #5C5D61 (6.58:1).
8. coversure.css has no :focus-visible rule (docs ring comes from docs page CSS).
9. No aria-pressed/selected/current anywhere (chips, tabs, slots, dates, menu).
10. Unnamed icon buttons (ticket copy, FAQ toggles); toast close is `<i>`; add-on "Learn more" spans not focusable.
11. Bottom sheets: no role=dialog / aria-modal / focus management.
12. Non-text contrast: field border 12% (1.32:1), input-box 16%, amount border #DDE0EE, radio unchecked, toggle off track #F4F4F4 (1.1:1), green toggle on (1.25:1).
13. White text on light fills: hero heading, sync toast gradient, price pill, carousel counters, "Free" tag.
14. Date strip fades live date buttons (1.42–3.38:1).
15. Field error not programmatic (aria-invalid, aria-describedby, icon).
16. Targets under 24px: inline links 14–16px tall, menu items 312x16, copy 22x22, checkbox 20x20. Team bar 44px.
17. Disabled slot and disabled field not actually disabled.

## Minor
18–19. Near-miss status colours (#059669 3.77, Pending tag 4.43, breakup keys 4.39); text-tertiary #8A8B8E 3.41 -> grey-800 #737477 (4.67).
20. aria-hidden on 186 Phosphor icons; alt guidance for 120 cs-art slots.
21. Header title is `<p>`, should be h1.
22. "+ Add" x8 / "Learn more" x16 need context labels; underline inline links.
23. Generic error alert copy.
24. Fixed 360/412 screens don't reflow at 320px; text-spacing clips in alert/cards.

Method: axe-core 4.10.2 per example, pixel-sampled contrast, token matrix, target bounding boxes, Tab walks on 4 screens, ARIA tree with coversure.css only. Limits: DM Sans not loaded in test browser; cs-art placeholders; no real VoiceOver/TalkBack pass.
