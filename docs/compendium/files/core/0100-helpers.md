---
title: Helpers
summary: The storage key, the check mark SVG, $, pad, esc, and ids for new chores.
---
Small pieces used all over the app.

@@ ^
**`LS`** is the name everything is saved under in the browser's storage: `zoneCleaning.v1`. Changing it would make every phone start afresh, as if nothing had been saved.

@@ CHECK
**`CHECK`** is the white tick drawn inside a box, as SVG text. Every box has one; CSS hides it until the row is ticked (see [[src/css/0060-chores.css]]). The chapter [[welcome]] has a live example of it.

@@ $
**`$(s)`** finds the first element matching a CSS selector: `$('#dayNum')`, `$('#sheet')`.

@@ pad
**`pad(n)`** writes a number with at least two digits, for day keys: `7` becomes `07`.

@@ esc
**`esc(s)`** makes typed text safe to put in HTML, replacing `& < > " '` with their HTML codes. Chore names and the Assigned to name go through it. See [[the-checklist]] for a live example.

@@ uid
**`uid`** starts at the time the page opened, in milliseconds.

@@ newId
**`newId()`** makes an id for a chore added in edit mode: `t` and the next `uid` in base 36 (digits and letters), like `tmj3x9q2a`. Starting from the clock means ids made on different days don't repeat, and the `t` keeps them apart from the default ids like `z1d3`.
