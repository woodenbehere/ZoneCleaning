---
title: The shape of the saved data
summary: Types for VS Code's autocomplete. The build ignores this file.
---
See [[saved-data|What the app saves]].

@@ ^
Describes `state` for VS Code, so typing `state.` offers `zones`, `names`, `weekStart`, `daily`, `weekly` and `active`, with a note on each. It's TypeScript notation, but only for the editor: the app is plain JavaScript and the build never reads this file.

- **`Task`**: a chore, with an optional `sub` list for a group.
- **`Zone`**: one zone and its own copy of the two lists.
- **`Period`**: a `done` set and the day or week `key` it belongs to.
- **`AppState`**: all of it together.

The `@type {AppState}` comment above `let state` in [[core/0110-saved-data.js]] connects the two.
