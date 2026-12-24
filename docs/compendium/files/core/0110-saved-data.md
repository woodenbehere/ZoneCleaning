---
title: Saved data
summary: buildDefaults copies the zones with ids; load, state and save keep everything on the phone.
---
See [[saved-data|What the app saves]] for the shape of `state`, and [[the-zones|The four zones]] for the ids.

@@ ^
**`buildDefaults()`** turns [[DEFAULT_ZONES]] into the lists the app works with. For each zone it fills in `short` (the full name if there's no short one) and turns each chore into `{ id, t }`, or `{ id, t, sub }` for a group. The id is made from the zone, the list (`d` or `w`) and the position: `z2w1`, and `z2w1_0` for that group's first sub-chore.

It makes fresh objects every time, so restoring the lists never shares anything with an earlier copy.

@@ load
**`load()`** reads the saved text and uses it if it parses and has `zones`. Otherwise (first visit, or something unreadable) it starts afresh: default lists, no names, week starting Sunday (`weekStart: 0`), empty `daily` and `weekly` with blank keys (so the first [[rollover]] fills them in), and Zone 1 open.

It doesn't check a version or fill in anything missing from older saved data, which is fine while the shape has never changed.

@@ state
**`state`** is everything the app remembers. The `@type` comment above it tells VS Code its shape (from [[src/types/app.d.ts]]); it means nothing to the browser.

@@ editing
**`editing`** is whether edit mode is on. It's kept apart from `state` so it's never saved: the app always opens out of edit mode.

@@ save
**`save()`** writes `state` as text. If the browser refuses (private browsing, full storage), the app carries on and the change just isn't kept.
