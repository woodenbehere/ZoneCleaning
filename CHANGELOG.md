# Changes

Newest first. Each version matches the footer and the cache name in sw.js.

## v4 — 2026-12-27

- An update to this app no longer clears the other Parden apps' offline copies. All the apps share one address (woodenbehere.github.io) and so one set of caches; the service worker now clears only this app's own old caches.

## v3 — 2026-12-24

- The **Code Compendium** (`compendium/`): every line of the app explained, in 6 parts and 13 chapters (the zones, the checklist and its schedule, counting progress, edit mode and settings, and more), with 10 live examples you can edit and run, screenshots with sample progress beside the code, search, and a list of 13 problems and ideas found while writing it. It installs as its own app, with a CC seal on the zone-tiles icon.
- The app's service worker leaves the compendium to its own service worker. Nothing else in the app changes.
- The smoke test takes screenshots with sample progress in every zone, for the compendium.

## v2 — 2026-12-24

- The code is now laid out for VS Code: `src/` holds one file per feature, the zones and their chores sit in `src/js/data/`, and `index.html` is built from them (minified). Nothing changes in how the app works: the built script and stylesheet are identical to v1's.
- The footer now shows the version (v2), and `sw.js` names it `VERSION` so the build can read it.
- Tools: build, code map, version bump, lint, a smoke test that walks through checking chores, edit mode, settings and the daily and weekly resets, and a CI check on every push.

## v1 — 2026-11-05

- First release: four zones (Kitchen, Bathroom, Dining / Living Room & Floors, Outside) with Daily and Weekly checklists from the paper sheets, grouped sub-chores, automatic daily and weekly reset, Assigned to names with rotation, edit mode, settings, install and offline.
