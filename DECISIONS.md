# Decisions

Every standing decision for the CoverSure design system, newest first within each topic. Where a later decision replaced an earlier one, both are listed so the history is clear. "Dhanesh" is the designer who owns the system.

## Source of truth

| Date | Decision | Notes |
|---|---|---|
| 25 Nov 2026 | **Nothing from wireframes goes into the design system.** Only final, hi-fi designs are source material. | Buy policy page wireframes (Figma 4278:71476) and Claims Pass wireframe boards (W*) are excluded. |
| 25 Nov 2026 | The input fields, title styles, selection chips and icons Dhanesh built in the Home insurance flow **replace** the older Design_System_2025 versions as the shared components. | Shipped in 2.4.0 (`cs-field`, `cs-field-rich`, `cs-choice-chips`, `cs-title-*`, line icons). |
| 9 Nov 2026 | The final Home insurance buying journey designed in Claude ("Home Insurance Flow") is the source for all Home insurance screens. | Earlier Figma lead form kept as "Home insurance · older lead form". |
| 3 Nov 2026 | The blue Home-insurance hero is the older journey style. New lead forms use the **Cover journeys** layout (from the CI / PA / Hospital expenses journeys). | From Dhanesh's comment "this one is older, update is with new". |
| Oct 2026 | **Copy Figma values exactly. Never normalize** (radii, paddings, icons, colours, shadows, gradients). Verify every coded component against a Figma screenshot. | v1 normalized values and was rejected as amateur. Replaces nothing; applies to everything since 2.0.0. |
| 30 Oct 2026 | When a product screen and the Design_System_2025 file disagree, the DS file wins. | Refined by the decisions above: the newest final designer-built work wins over older Figma files. |

## Colour, type and tokens

| Date | Decision |
|---|---|
| 30 Oct 2026 | Text black is **#16181D** (grey-1200). #070C1A, #000, #111928 and #1D1F21 are retired. |
| 30 Oct 2026 | Navy tokens added from the brand guidelines: Midnight **#001965**, Royal **#0032C8**. |
| 30 Oct 2026 | Brand font is **DM Sans** (optical size 14, as in Figma). Poppins, Montserrat 900 and Rock Salt only where the Figma components use them. |
| 30 Oct 2026 | Icons are **Phosphor 2.1** (regular, light, bold, fill), class names as in @phosphor-icons/web; plus the Home flow line icons since 2.4.0. |
| 30 Oct 2026 | Banner types unified at radius 12, padding 12 in v1. *(v1 decision; 2.0.0 copies each Figma banner's own values instead.)* |

## Code and delivery

| Date | Decision |
|---|---|
| 2 Dec 2026 | Everything (files, docs site, discussions, decisions, releases) lives in this GitHub repo so it can be shared with anyone. The repo is updated daily when the design system changes. |
| Oct 2026 | Host the CSS on **GitHub + jsDelivr** as a single link usable in any project. |
| Oct 2026 | One central docs place, structured like Tailwind's docs with Material-style component pages and Apple-HIG-style usage guidance, listing every variant so people copy instead of rebuilding or searching Figma. |
| 30 Oct 2026 | Class names have **no prefix** for utilities (`bg-brand`, `p-4`), `cs-` for components (`cs-btn cs-btn--primary`). Spacing follows Tailwind (1 = 4px). CSS variables follow Figma code syntax (`var(--text-primary)`). |
| 30 Oct 2026 | Tailwind is used for components; a Tailwind/NativeWind preset gives the same utility names. React Native: never pair `fontFamily` with `fontWeight`. |

## Sound (2.5.0)

| Date | Decision |
|---|---|
| 2 Dec 2026 | UI sound is a finishing layer: it confirms meaningful moments and never replaces visual feedback. |
| 2 Dec 2026 | Sounds mix by moment: **soft** is the default, **minimal** for small repeated actions, **glass** only for money moments (payment, policy bought, renewal). |
| 2 Dec 2026 | Web: sound off until the user turns it on. Mobile: on, follows the silent switch, always paired with a haptic. Master volume ≤ 0.5. |
| 2 Dec 2026 | Every sound file must be logged in SOUNDS.md with its source and licence before it ships. |

## Haptics (2.6.0)

| Date | Decision |
|---|---|
| 2 Dec 2026 | Six haptics chosen by meaning: `selection` (picking), `light` (something commits), `medium` (destructive), `success` / `warning` / `error` (outcomes after the server answers). |
| 2 Dec 2026 | One haptic per user action, in the same frame as the visual change; never on scroll, typing, navigation, sheets, incoming toasts or loading; never the only feedback. |
| 2 Dec 2026 | Every sound cue has a paired haptic that still fires when sound is off. Haptics default on (app and supported browsers), with a Vibration setting next to Sound. |

## Experience foundations (2.7.0)

| Date | Decision |
|---|---|
| 2 Dec 2026 | Add motion, waiting/empty/error states, UX writing, accessibility, Indian formatting and languages, celebration, trust and an illustration library to the design system. |
| 2 Dec 2026 | Motion tokens are the values already used in the final Home flow (press 120 ms, state 150 ms, sheet 280 ms, CoverSure ease-out `cubic-bezier(.2,.8,.2,1)`, overshoot pop `cubic-bezier(.34,1.56,.64,1)`, 0.1 s stagger). New work picks the closest token. |
| 2 Dec 2026 | New patterns with no final design yet (skeleton, wait steps) ship marked **Proposed** until Dhanesh signs them off. |
| 2 Dec 2026 | Accessibility fixes that don't change the look ship now; fixes that change colours or sizes wait for a design decision. |
| 2 Dec 2026 | Money uses Indian grouping (₹12,00,000); short covers follow the majority of final screens (₹30L, ₹1.5Cr); dates "03 Aug 1992"; phones "+91 98765 43210"; Latin digits in every language. |
| 2 Dec 2026 | Celebrate only policy bought / payment successful, claim approved or settled, renewal done, family fully covered — once per moment, after the server confirms. |
| 2 Dec 2026 | Trust pieces use only true, current facts; no invented reviews, ratings or counters. |

## Waiting on a decision
See [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md).
