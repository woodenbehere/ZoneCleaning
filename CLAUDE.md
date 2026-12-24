# Zone Cleaning — working notes

The app's source is `src/` (see CODEMAP.md). `index.html` is built from it; **never edit index.html by hand** — a hand edit is overwritten by the next build, and CI fails while index.html and src/ disagree.

## Releasing a change

1. Edit `src/` (the zones and their starting chores are in `src/js/data/`). New files: `src/js/<folder>/NNNN-name.js`, numbered to run in the right place, starting with a one-line `/* title */` comment.
2. If the saved data's shape changes, migrate old data in `load()` and test with a sample of it; update `src/types/app.d.ts`.
3. `node tools/version.mjs` bumps `VERSION` in `sw.js` and rebuilds; the footer follows it automatically.
4. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/build.mjs --check`, `node tools/smoke.mjs` (all must pass), then look at the screenshots in `smoke-out/`.
5. **Update the Code Compendium** (`compendium/`, explanations in `docs/compendium/`). It must match every change:
   - `node tools/compendium.mjs --status` lists files with no explanation and explanations whose code changed.
   - Rewrite the affected blocks in `docs/compendium/files/<path>.md`, then `node tools/compendium.mjs --accept=<path>`. Never accept without re-reading the code.
   - New files get a new explanation file (and a place in `docs/compendium/book.json` if they're in a new folder); problems or ideas found go in `docs/compendium/issues.md`, fixed ones come off.
   - Live examples (```try blocks in chapters) take their code from src/js on every build: if a shown function changed, re-read the example's text and "Things to try". `node tools/try-check.js` runs them all.
   - Screenshots: `node tools/smoke.mjs --out=/tmp/smk`, then `python3 tools/compendium-shots.py /tmp/smk`.
   - `node tools/compendium.mjs` to rebuild; `--check` must pass (CI runs it).
6. Add a section to `CHANGELOG.md`.
7. Commit and push to `main`. CI runs the build check, the compendium check, lint, the smoke test and the live examples.
