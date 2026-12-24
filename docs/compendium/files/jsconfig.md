---
title: jsconfig.json
summary: Tells VS Code which files make up the app, so Go to definition works across files.
---
@@ ^
VS Code reads this to understand the project. It treats every file in `src/js` and the types in `src/types` as one program, so **Go to definition** and autocomplete work across files, the same way the build joins them. It knows the browser's names (`DOM`) and modern JavaScript (`ES2022`). Built and generated files (`index.html`, `compendium`, `tools`) are left out so they don't show up twice in searches. `checkJs` is off: VS Code helps but doesn't mark type errors.
