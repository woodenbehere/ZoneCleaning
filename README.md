# Zone Cleaning

A household chore checklist for the phone, split into four zones: Kitchen, Bathroom, Dining / Living Room & Floors, and Outside. Each zone has a Daily list that clears every morning and a Weekly list that clears on the day you choose. Put a name on each zone, rotate the names when it's time to swap, and add or remove chores. Everything stays on the phone. It works offline and installs to the home screen.

Use it: https://woodenbehere.github.io/ZoneCleaning/

Parden Web Apps 2026

**Code Compendium:** https://woodenbehere.github.io/ZoneCleaning/compendium/ explains every line of the code, with live examples you can edit and run. It installs as its own app (the zone tiles with a CC seal).

## Working on the code

The app is one page, `index.html`, but that file is **built** from the sources in `src/`. Edit `src/`, never `index.html`.

```
src/
  index.template.html      the page: head and all the markup
  css/NNNN-name.css        the styles, one file per part of the page
  js/data/                 the four zones and their chores, as written on the paper sheets
  js/core/                 helpers, and loading and saving the app's state
  js/schedule/             daily and weekly reset, and counting what's done
  js/checklist/            drawing the zone screen and lists, and tapping chores
  js/ui/                   the pop-up message
  js/edit/                 edit mode and the Assigned to name
  js/settings/             the settings sheet
  js/app/                  reset at midnight, install, offline, start-up
  types/app.d.ts           the shape of the saved data, for autocomplete
tools/                     build, code map, version bump, smoke test, compendium
CODEMAP.md                 every file and every function, with links (generated)
compendium/                the Code Compendium app (built; its data is generated)
docs/compendium/           the compendium's chapters and explanations (written by hand)
```

The script files all run in one shared scope, in the order of their numbers, exactly as if they were one script. So a function in `checklist/` can call one in `schedule/` with no imports. Numbers go up in tens, so a new file can slot in between two others.

**[CODEMAP.md](CODEMAP.md)** lists every file and every top-level name with a link to its line. In VS Code, Ctrl+P and a file name, or Ctrl+Shift+O and a function name, gets you anywhere fast.

### In VS Code

Open the folder and accept the recommended extensions (Prettier and ESLint). Then:

- **Ctrl+Shift+B** builds `index.html`.
- **Terminal › Run Task** has the rest: unminified build for debugging, lint, code map, and a local server.
- Saving a `.js` or `.css` file formats it with Prettier.
- `index.html` and `CODEMAP.md` open read-only, as a reminder that they're generated.

### Commands

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Build `index.html` (minified, names kept) |
| `node tools/build.mjs --dev` | Build it unminified, easier to debug in the browser |
| `node tools/version.mjs` | Bump the version (in `sw.js`; the footer follows) and rebuild |
| `node tools/codemap.mjs` | Refresh CODEMAP.md and the linter's list of names |
| `npx eslint src/js` | Lint: undefined names, duplicate keys and the like |
| `node tools/smoke.mjs` | Open the app at 344, 390 and 884 px in light and dark and walk through it |
| `node tools/compendium.mjs` | Rebuild the Code Compendium (`--status` lists explanations to review) |

### Releasing a change

1. Edit `src/`.
2. `node tools/version.mjs` (bumps `sw.js` and rebuilds).
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/smoke.mjs`.
4. Update the compendium: `node tools/compendium.mjs --status` lists explanations to review; see CLAUDE.md.
5. Add a line to `CHANGELOG.md`, commit and push. GitHub runs the same checks on every push.

### Where to change things

- **The chores in each zone (the starting lists):** `src/js/data/0010-default-zones.js`. Lists already on a phone keep their own copy; Settings › Restore original lists picks up the new ones.
- **Zone colours and emoji:** the same file (`color`, `icon`).
- **When the week starts by default:** `weekStart` in `src/js/core/0110-saved-data.js`.
- **Page colours** (light and dark): `src/css/0010-base.css`.
- **The footer:** `src/index.template.html`.
