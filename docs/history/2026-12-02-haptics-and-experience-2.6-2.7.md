# 2.6.0 Haptics and 2.7.0 Experience foundations (2 Dec 2026)

## 2.6.0 Haptics
- Asked by Dhanesh after sound: "also work on haptics, that wanted to use and add that for UIs".
- Built to the rules in his React Native motion skill: `selection` for steps, `light` when something commits, `medium` for destructive actions, notification haptics for outcomes; once per user action, same frame as the visual, never the only feedback.
- Files: `dist/coversure-haptics.js` (web, Vibration API: works on Android browsers only; iPhone browsers have no web haptics), `dist/react-native/coversureHaptics.ts`, `dist/coversure-haptic-tokens.json`.
- Sound pairing: `CoverSureSound.play(cue)` fires the cue's haptic even with sound off. `notification` changed to no haptic.
- Checked in Chrome with a stubbed vibration motor: patterns correct, second call within 80 ms blocked, sound-off still vibrates, off setting remembered.

## 2.7.0 Experience foundations
Dhanesh asked what else makes the experience impactful; eight areas were proposed and he chose all eight.

| Area | What shipped | Source |
|---|---|---|
| Motion | Tokens, entrance utilities, press feedback, reduced-motion handling, RN values | Values measured from the final Home flow CSS (49 transitions, 58 animations, 38 keyframes): press .1–.12s, state .15s, select .18–.2s, field label .22s, sheets .25–.28s on `cubic-bezier(.2,.8,.2,1)`, pops on `cubic-bezier(.34,1.56,.64,1)`, success titles staggered .1s; press scales .97/.96/.92, fills brightness .92 |
| Waiting, empty, error | Timing table, links to final result screens, empty and error examples; **Proposed** `cs-skeleton` and `cs-wait` | Final Home screens (in progress, pending, failed, receipt) + new proposals |
| UX writing | Voice, tone by moment, buttons, errors, word list | Copy from the final screens; label casing inconsistency flagged |
| Accessibility | Focus ring, `cs-sr-only`, `cs-hit`; 28 examples fixed with attributes only | 9 Nov audit; visual changes listed as decisions |
| Indian formatting | `coversure-format.js`; Devanagari fallback | Formats counted in the final designs (₹12,00,000; ₹30L majority; 03 Aug 1992; +91) |
| Celebration | `coversure-celebrate.js`, `cs-confetti` | Home flow success screen choreography and confetti art |
| Trust | One page with rules | Existing pieces: reassurance band, insurer section, advisor banner with IRDAI, trust footer |
| Illustrations | Library of 28 images with style rules | Home flow assets |

Verification: Chrome/Playwright regression of the button, toggle, checkbox, Home insurance, bottom sheet, input and chip pages — pixel-identical to 2.6.0. All 8 new pages render with no console errors; formatter, celebration (confetti, sound, haptic) and motion demos work.
