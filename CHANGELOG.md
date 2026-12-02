# Changelog

## 2.7.0 — 2 Dec 2026 · Experience foundations
- **Motion** (Foundations): duration and curve tokens taken from the final Home flow (`--motion-*`, `--ease-*`, `--press-*`), entrance utilities (`cs-anim-rise`, `-rise-lg`, `-fade`, `-pop`, `-sheet`, `-scrim`, `-shake` with `--cs-delay` for stagger) and press feedback (`cs-press-card` .97, `-chip` .96, `-icon` .92, `-fill` brightness .92). All switch to a 1 ms fade with reduced motion.
- **Waiting, empty and error states** (Experience): timing rules, links to the final result screens, and two **proposed** components: `cs-skeleton` and `cs-wait` (wait steps).
- **UX writing** (Experience): voice, tone by moment, button and error rules, word list.
- **Accessibility**: `:focus-visible` ring in coversure.css (also on the journey input box), `cs-sr-only`, `cs-hit` (44 px touch area). 28 docs examples fixed without visual change: toggles (`aria-checked`, name), checkboxes (`role="checkbox"`), icon-only buttons (names), bottom sheets (`role="dialog"`). Visual contrast fixes listed for a design decision.
- **Indian formatting and languages**: `dist/coversure-format.js` (`money`, `cover`, `words`, `date`, `phone`, `perDay`) and a Devanagari font fallback for `lang="hi"` / `lang="mr"`.
- **Celebration**: `dist/coversure-celebrate.js` and `cs-confetti` (the Home flow success choreography with the `purchase` sound and `success` haptic, once per moment).
- **Trust** page (existing pieces from the final screens) and an **Illustrations** library (28 images).
- Verified: existing component pages render pixel-identical to 2.6.0.

## 2.6.0 — 2 Dec 2026 · Haptics
- New **Haptics** foundation: six haptics (`selection`, `light`, `medium`, `success`, `warning`, `error`) mapped to iOS, Android, Expo and web vibration patterns (`dist/coversure-haptic-tokens.json`).
- `dist/coversure-haptics.js`: on where the device supports it (Android browsers), `data-cs-haptic`, `data-cs-haptics-switch`, one haptic per action (80 ms).
- `dist/react-native/coversureHaptics.ts`; the React Native sound module now uses it.
- Every sound cue has a paired haptic that fires even when sound is off. `notification` no longer vibrates (incoming toasts aren't a user action).

## 2.5.0 — 2 Dec 2026 · Sound
- New **Sound** foundation: 18 CC0 UI sounds (`dist/assets/sounds/`), a web player (`dist/coversure-sound.js`: off by default, `data-cs-sound` attributes, 80 ms cool-down, master ≤ 0.5) and a React Native / Expo module with haptics (`dist/react-native/coversureSound.ts`).
- Sound tokens (`dist/coversure-sound-tokens.json`) and a licence log (`SOUNDS.md`).
- Docs: Foundations › Sound page with a try-it demo and play buttons.
- coversure.css unchanged. First release published to this GitHub repo, with all earlier history.

## 2.4.0 — 25 Nov 2026 · Home flow pieces become shared components
- The Home insurance flow's input fields, title styles, selection chips and icons replace the older Design_System_2025 versions: `cs-field`, `cs-field-group`, `cs-field-rich`, `cs-prompt`, `cs-label-section`, `cs-caption`, `cs-form-group`, `cs-form-section`, `cs-choice-chips`, `cs-option-tiles`, `cs-option-cards`, `cs-quick-chips`, `cs-amount-chips`, `cs-line-tabs`, 11 title styles (`cs-title-*`, `cs-eyebrow-label`, `cs-subtitle`).
- Shared states: `cs-is-focused`, `cs-is-filled`, `cs-is-error`, `cs-is-valid`, `cs-is-autofilled`, `cs-is-on`, `cs-is-active`.
- 34 line icons (`assets/icons/line/`) and 23 icon files replacing 32 per-screen duplicates.
- Done by renaming only; all 40 Home examples and 14 state checks pixel-identical to 2.3.0. Docs: 253 examples, 45 components, 151 icons.

## 2.3.0 — 9 Nov 2026 · Final Home insurance flow
- Home insurance updated to the final buying journey designed in Claude: 9 screens, 6 bottom sheets, an empty-state screen and 24 reusable pieces, copied 1:1 and verified pixel-identical. Real images in `assets/home-insurance/`.
- The earlier Home lead form moved to "Home insurance · older lead form".

## 2.2.0 — 3 Nov 2026 · Latest Figma updates
- New Cover journeys components (journey header, question title, input box, caution note, answer cards, CTA dock, cover landing and card) from the Oct 2026 CI / PA / Hospitalisation journeys.
- Cyber lead form and landing moved to this newer layout. All 163 earlier source nodes re-checked: no changes.

## 2.1.0 — 1 Nov 2026 · Home and Cyber insurance
- Home insurance: 23 new components and 5 screens matched to Figma (JFM 2026 › Home insurance).
- Cyber insurance: 10 examples composed from matched components (no cyber screens in Figma yet).

## 2.0.0 — late Oct 2026 · Rebuilt 1:1 from Figma
- Every component rebuilt from Figma and verified against screenshots: exact sizes, paddings, radii, colours, gradients, shadows and line heights. Phosphor icons added.
- The v1 approximations (`cs-banner`, `cs-input`, `cs-card`…) were removed.

## 1.1.0 — 30 Oct 2026
- First component library (replaced by 2.0.0).

## 1.0.0 — 30 Oct 2026
- Tokens and utilities.
