---
title: The project around the app
summary: The page template, the service worker, the manifest, the icon, the tools, and the settings files.
---
Everything outside `src/js` and `src/css` that the app or its tools need:

| File | What it is |
|---|---|
| [[src/index.template.html]] | The page the script and styles are built into: head, header, totals, footer, tabs, settings sheet. |
| [[sw.js]] | The service worker: offline, and new versions. It also holds the version number. |
| [[manifest.webmanifest]] | Name, colours and icons for installing. |
| [[icon.svg]] | The app's icon (the PNG icons are made from it). |
| [[src/types/app.d.ts]] | The shape of the saved data, for VS Code. |
| `tools/` | The build, version bump, code map, smoke test, and this compendium's tools. |
| [[eslint.config.mjs]], [[.prettierrc.json]], [[jsconfig.json]] | The linter, the formatter, and how VS Code reads the project. |
| `.vscode/` | Settings, tasks and recommended extensions for VS Code. |
| [[package.json]] | Shortcuts for the commands, and the development tools. |
| [[.github/workflows/check.yml]] | What GitHub runs on every push. |

`README.md`, `CLAUDE.md` (notes for future Claude sessions: never edit index.html, and the release steps), `CHANGELOG.md` and the generated `CODEMAP.md` are documents rather than code, so they aren't shown here.
