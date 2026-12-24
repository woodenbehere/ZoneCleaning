---
title: The browser's names
summary: Every name the browser itself provides, for the linter.
---
@@ ^
A long list of names like `document`, `localStorage`, `setInterval` and `navigator`. [[eslint.config.mjs]] reads it so the linter knows these are defined by the browser, and only flags names that are defined nowhere. It's the same list in all the Parden Web Apps.
