# Daily sync: how the repo is kept up to date

Run by a daily scheduled Claude task. Follow these steps exactly. If nothing changed, change nothing and push nothing.

## Sources
- **Live docs artifact** "CoverSure UI": slug `be093b99-4174-45bb-b961-298711124e01`. Tools: `get_artifact` (version), `list_files` (paths + sha256), `read_file` (contents; `index.html` is ~4.6 MB, read it in parts with `offset`/`limit` and reassemble; check the SHA-256 against `list_files`).
- **Claude project** "CoverSure - design system" docs (when the Projects tool is available): `claude/design-system-v2-notes.md` and any newer `claude/*.md` notes.
- **Past chats in the project** (when the past-chats tools are available): sessions updated since `last_sync`.

## Steps
1. Clone `Dhanesh100/CoverSure-design-system` (shallow) and read `.sync/state.json`.
2. `get_artifact` on the slug. If `version` equals `state.docs_artifact.version` and no project doc or chat is newer than `last_sync`, stop: report "No changes".
3. `list_files`; for each file whose sha256 differs from `state.files` (after mapping, see `state.mapping`), download it and place it:
   - `coversure.css` → `dist/coversure.css`, then regenerate `dist/coversure.min.css` (`npx csso-cli dist/coversure.css -o dist/coversure.min.css`) and `dist/coversure-tokens.json` (all `:root` variables).
   - `coversure-*.js` → `dist/`, plus `.min.js` (`npx terser … -c -m --comments '/^!/'`).
   - `assets/**` → `dist/assets/**`. Remove files that the artifact no longer has.
   - `index.html` → `index.html` with `src="assets/` → `src="dist/assets/`, `src=\"assets/` → `src=\"dist/assets/`, `href="coversure.css"` → `href="dist/coversure.css"`, `<script src="coversure-….js">` → `dist/…`.
4. Read the version label in `index.html` (`<span class="d-ver">vX.Y.Z</span>`) and the Releases table on the Introduction page. Add any new release to `CHANGELOG.md`.
5. From changed project notes and new chats, add new decisions to `DECISIONS.md` (with date), update `OPEN-QUESTIONS.md` (remove answered ones, add new ones), add a dated entry to `docs/DISCUSSIONS.md`, and copy changed notes into `docs/history/`. Only record what the designer actually said or decided; never invent.
6. Update `.sync/state.json` (version, file hashes, `last_sync`).
7. Commit with a message like `Sync 2.8.0: <one-line summary>` and push `main` (`-c push.negotiate=true`). If the version changed, also try `git push origin refs/tags/vX.Y.Z`; the Claude session proxy may drop tag pushes, so if it fails, say in the report that the owner should create release `vX.Y.Z` on GitHub (Releases → Draft a new release → tag on `main`). If the branch push is refused, report that the Claude GitHub App needs access to this repo.
8. Report in a few lines what changed.
