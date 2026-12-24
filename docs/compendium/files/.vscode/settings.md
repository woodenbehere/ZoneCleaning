---
title: VS Code settings
summary: Format on save, read-only generated files, and section headers in the minimap.
---
@@ ^
Settings that apply when this folder is open in VS Code:

- **Format on save** with Prettier for JavaScript and CSS, and a ruler at 120 characters to match it.
- **Read-only** for the generated files (`index.html`, the compendium's page, `CODEMAP.md`), as a reminder not to edit them.
- **Left out of search**: the built page and the generated lists in `tools/`, so a search finds the source, not three copies of it.
- `*.template.html` is treated as HTML; ESLint uses the newer "flat" config file; section headers show in the minimap.
