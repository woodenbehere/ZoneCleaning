---
title: Building a list
summary: listHTML writes one Daily or Weekly card; activeZone finds the open zone.
shots: 390-light-2-bathroom 390-light-4-edit
---
See [[the-checklist|Drawing the screen and answering taps]] for a live example.

@@ ^
**`listHTML(z, freq, title, note)`** builds one card for zone `z`, where `freq` is `'daily'` or `'weekly'`. It takes the matching `done` set, the [[tally]], and whether the list is complete.

@@ listHTML / if (task.sub && task.sub.length)
**A group** is a row with `data-group`, its box `checked` when every sub-chore is ticked and `partial` (the dash) when some are, and a count like `2/4`. Under it, an indented list of its sub-chores, each a row with `data-leaf`. In edit mode, every row gets a ✕; a sub-chore's ✕ also carries `data-parent`, so the tap handler knows which group to take it from.

@@ listHTML / return `<li class="task"><div class="row
**A plain chore** is one row with `data-leaf`, `checked` if its id is in `done`, and a ✕ in edit mode.

@@ listHTML / return `<section class="list">
**The card**: title and subtitle; in the corner, **✓ All done** or `3 of 8`; the thin bar; the rows (or *No tasks* if every chore was removed); and in edit mode, the Add form, marked `data-add` with the list it adds to.

@@ activeZone
**`activeZone()`** is the open zone, or the first one if the saved id doesn't match any. Used by the tap handler, the Add form and [[celebrate]].
