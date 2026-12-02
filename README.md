# CoverSure Design System

The coded CoverSure design system (CoverSure UI), its docs, and the full record of how it was built: every discussion, decision and release. Share this repo with anyone who designs or builds CoverSure screens.

**Current version: 2.7.0** · [Changelog](CHANGELOG.md) · [Decisions](DECISIONS.md) · [Open questions](OPEN-QUESTIONS.md) · [Discussion log](docs/DISCUSSIONS.md)

## See it
- **Docs site:** open `index.html` (or turn on GitHub Pages: *Settings → Pages → Deploy from branch → main / root*; the site is then at `https://dhanesh100.github.io/CoverSure-design-system/`).
- The docs are structured like Tailwind's: Foundations (colour, type, spacing, icons, illustrations, motion, sound, haptics), Experience (waiting/empty/error states, UX writing, accessibility, Indian formatting, celebration, trust), Products (Home, Cover journeys, Cyber), and every component with examples, Copy HTML and a playground.

## Use it
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Dhanesh100/CoverSure-design-system@2.7.0/dist/coversure.min.css">
<body class="cs">
  <button class="cs-btn cs-btn--primary cs-btn--l">Continue</button>
</body>

<!-- optional -->
<script src="https://cdn.jsdelivr.net/gh/Dhanesh100/CoverSure-design-system@2.7.0/dist/coversure-sound.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/Dhanesh100/CoverSure-design-system@2.7.0/dist/coversure-haptics.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/Dhanesh100/CoverSure-design-system@2.7.0/dist/coversure-format.js"></script>
<script src="https://cdn.jsdelivr.net/gh/Dhanesh100/CoverSure-design-system@2.7.0/dist/coversure-celebrate.js" defer></script>
```
Pin the version (`@2.7.0`) so screens never change by surprise. Version links work once the release tag exists on GitHub (*Releases → Draft a new release → tag `v2.7.0` on `main`*). Until then, use `@main` (always the latest; jsDelivr may cache it for up to 12 hours).

## What's in the repo
| Path | What |
|---|---|
| `dist/coversure.css`, `.min.css` | All components and utilities (DM Sans, Phosphor icons, tokens as CSS variables) |
| `dist/coversure-tokens.json` | Every CSS variable as JSON (colour, type, spacing, radius, shadow, motion) |
| `dist/coversure-sound.js`, `dist/assets/sounds/` | UI sound player and 18 CC0 sounds ([SOUNDS.md](SOUNDS.md)) |
| `dist/coversure-haptics.js`, `dist/coversure-haptic-tokens.json` | Web haptics and the iOS / Android / Expo / web haptic map |
| `dist/coversure-format.js` | Indian money, cover, date and phone formats |
| `dist/coversure-celebrate.js` | The success celebration (motion + sound + haptic) |
| `dist/react-native/` | `coversureSound.ts`, `coversureHaptics.ts` for Expo |
| `dist/assets/` | Icons, line icons, Home insurance images, sounds |
| `index.html` | The docs site |
| `docs/history/` | Build notes, audits and release notes, oldest first |
| `docs/DISCUSSIONS.md` | Every working session: what was asked, decided and delivered |

## Ground rules
1. Copy Figma and final-design values exactly; never normalize.
2. Only final, hi-fi designs go into the system; never wireframes.
3. The newest final designer-built work wins over older Figma files.
4. Anything new without a final design ships marked **Proposed** until the designer signs it off.

Full list with dates: [DECISIONS.md](DECISIONS.md).

## How this repo stays up to date
The design system is built in Claude (project "CoverSure - design system"); the live docs are the "CoverSure UI" artifact. A daily scheduled Claude task:
1. compares the live docs and project notes with `.sync/state.json`;
2. if anything changed, copies the changed files here, updates CHANGELOG, DECISIONS, OPEN-QUESTIONS and the discussion log;
3. commits, tags the new version and pushes. If nothing changed, it does nothing.

The steps are in [docs/SYNC.md](docs/SYNC.md).

## Owner
Dhanesh, Product Designer, CoverSure. Audio is CC0 (uisfx); code MIT unless a file says otherwise. Insurer logos and advisor photos belong to their owners.
