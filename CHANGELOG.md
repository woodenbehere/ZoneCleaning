# Changes

Newest first. Each version matches the footer and the cache name in sw.js.

## v2 — 2026-12-24

- The code is now laid out for VS Code: `src/` holds one file per feature, the zones and their chores sit in `src/js/data/`, and `index.html` is built from them (minified). Nothing changes in how the app works: the built script and stylesheet are identical to v1's.
- The footer now shows the version (v2), and `sw.js` names it `VERSION` so the build can read it.
- Tools: build, code map, version bump, lint, a smoke test that walks through checking chores, edit mode, settings and the daily and weekly resets, and a CI check on every push.

## v1 — 2026-11-05

- First release: four zones (Kitchen, Bathroom, Dining / Living Room & Floors, Outside) with Daily and Weekly checklists from the paper sheets, grouped sub-chores, automatic daily and weekly reset, Assigned to names with rotation, edit mode, settings, install and offline.
