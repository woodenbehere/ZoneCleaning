---
title: How the code is laid out
summary: One page built from fifteen small script files and ten stylesheets that run as one, and why it's done that way.
---
The app is one web page, `index.html`, with everything inside it: the markup, the styles and the script. That's what GitHub Pages serves and what your phone saves for offline use. But nobody edits `index.html` directly. It's **built** from the files in `src/`.

## The source folders

| Folder | What's in it |
|---|---|
| `src/index.template.html` | The page: the head, the header, the totals, the footer, the tab bar and the settings sheet. |
| `src/css/` | The styles, one file per part of the page, joined in number order. |
| `src/js/data/` | The four zones and their chores, as written on the paper sheets. |
| `src/js/core/` | Small helpers, and loading and saving everything the app remembers. |
| `src/js/schedule/` | Day and week keys, the daily and weekly reset, and counting what's done. |
| `src/js/checklist/` | Drawing the screen and its lists, and answering taps. |
| `src/js/ui/` | The pop-up message. |
| `src/js/edit/` | Edit mode and the Assigned to name. |
| `src/js/settings/` | The settings sheet. |
| `src/js/app/` | Clearing at midnight, install, offline, and start-up. |

## One script in many files

Every script file is named `NNNN-name.js`. The build joins them **in order of that number, across all folders**, into one script. So [[data/0010-default-zones.js]] runs first, [[core/0100-helpers.js]] next, and [[app/0690-start-up.js]] last.

Because they become one script, they share **one scope**: a function defined in `schedule/` can be called from `checklist/` with no `import`. The code map and this book list where every name is defined, and VS Code's "Go to definition" finds them too.

Order still matters for code that **runs at once** when the page loads, rather than inside a function:

- [[core/0110-saved-data.js]] loads `state` as soon as it runs, so it must come after the default zones it may need.
- The files that wire up buttons (`$('#editBtn').onclick = …`) need the page's markup, which is already there because the script sits at the end of the page.
- [[app/0690-start-up.js]] draws the screen. It's numbered last so that everything it calls already exists.

Functions are different: a function can call another defined in a later file, because by the time anyone taps anything, every file has run. The tap handler in [[checklist/0330-taps.js]] calls [[celebrate]], which is defined in the next file, and that's fine.

Numbers go up in tens, so a new file can slot in between two others without renumbering anything. The numbers aren't grouped by folder: `ui/0320` sits between two `checklist/` files because that's where the toast was in the original script, and keeping the original order is what makes the split provably safe.

## The data apart from the code

The chores live in [[data/0010-default-zones.js]], away from the code that uses them. To change a starting list, edit the strings there. (Lists already on a phone keep their own copy; see [[the-zones|The four zones]].)

## Generated files

- `index.html` is built from `src/` (see [[build-and-tools|The build and the tools]]).
- `CODEMAP.md` lists every file and every function with links to their lines.
- `tools/globals.json` lists every top-level name, so the linter knows they're defined.
- `compendium/data/` is this book's contents.

All of them are rebuilt by the tools; editing them by hand would only be overwritten.
