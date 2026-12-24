---
title: Edit mode, names and settings
summary: Adding and removing chores, the Assigned to names and how Rotate moves them, and each button on the settings sheet.
shots: 390-light-4-edit 390-light-5-settings
---
## Edit mode

The ✏️ button flips `editing` ([[edit/0400-edit-mode.js]]). It isn't saved: reopening the app always starts out of edit mode. While it's on:

- The button turns dark, and a message says *Edit mode: add or remove tasks*.
- [[listHTML]] adds a red **✕** to every chore, group and sub-chore, and an **Add** box under each list.
- Tapping a chore no longer ticks it ([[checklist/0330-taps.js]] skips checks while `editing` is true).

!shot 390-light-4-edit | Edit mode: a ✕ on every chore and an Add box under each list

**Adding.** The Add box is a small form. Submitting it (the Add button, or Enter on a keyboard) adds `{ id: newId(), t: text }` to the end of that list in the open zone, redraws, and puts the cursor back in the box so several chores can be added in a row. [[newId]] makes ids from the time the page opened plus a counter, written in base 36, so they can't clash with the position-based ids like `z1d3`.

**Removing.** A ✕ removes the chore at once, without asking. For a sub-chore, it's removed from its group; if that was the group's last sub-chore, the group becomes a plain chore that can be ticked itself.

What edit mode can't do: rename a chore, move one up or down, add a sub-chore, or add a new zone. Those, and the delete without asking, are on the [review list](#/issues).

## Assigned to

The banner's **Assigned to** box saves on every keystroke into `state.names`, keyed by zone ([[edit/0400-edit-mode.js]]). It doesn't redraw while you type, which would move the cursor.

**Rotate zones** in settings moves every name one zone along: whoever had Zone 1 gets Zone 2, and Zone 4's person goes back to Zone 1. An empty zone passes its emptiness along too.

```try
id: rotate
title: Four weeks of rotating zones
kind: rules
inputs: Four people = 4 | Three people = 3
ideas: Rotate the other way: change `ids[(i + 1) % ids.length]` to `ids[(i + ids.length - 1) % ids.length]` | With three people, follow the empty zone round: everyone gets a week off in turn
---
// the same steps as the Rotate button in settings/0500-settings-sheet.js
const ids = ['z1', 'z2', 'z3', 'z4'];
let names = {};
['Sam', 'Alex', 'Jordan', 'Riley'].slice(0, input).forEach((p, i) => (names[ids[i]] = p));
const rotate = old => { const n = {}; ids.forEach((id, i) => { n[ids[(i + 1) % ids.length]] = old[id] || ''; }); return n; };
const rows = [];
for (let w = 1; w <= 5; w++) {
  rows.push(['Week ' + w, ...ids.map(id => names[id] || '—')]);
  names = rotate(names);
}
table(rows, ['', 'Kitchen', 'Bathroom', 'Living', 'Outside']);
```

## The settings sheet

The ⚙️ button opens a sheet from the bottom ([[settings/0500-settings-sheet.js]]). Tapping the dark area above it, or **Done**, closes it.

| Setting | What it does | Asks first? |
|---|---|---|
| **Week starts on** | Sunday, Monday or Saturday. Takes effect from the next week; this week's checks are kept (see [[the-schedule|When the lists clear]]). | — |
| **Rotate zones** | Moves each name to the next zone. | No |
| **Clear today's checks** | Empties every daily list in every zone. | No |
| **Clear this week's checks** | Empties every weekly list. | No |
| **Restore original lists** | Rebuilds the lists from [[DEFAULT_ZONES]], undoing all edits. Names, checks and settings are kept. | Yes, with the browser's own OK / Cancel box |

!shot 390-light-5-settings | The settings sheet
