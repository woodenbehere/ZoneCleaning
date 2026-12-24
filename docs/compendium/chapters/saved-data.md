---
title: What the app saves
summary: The one object, state, that holds everything; where it's stored; and what happens when storage isn't there.
---
Everything the app remembers is one object, `state`, saved as text in the browser's storage under the key `zoneCleaning.v1` ([[LS]]). [[load]] reads it when the page opens and [[save]] writes it after every change.

## The shape of state

```js
{
  zones:    [ { id: 'z1', name: 'Kitchen', short: 'Kitchen', icon: '🍽️', color: '#d4683a',
                daily: [ { id: 'z1d0', t: 'Load / unload dishes' }, … ],
                weekly: [ … ] }, … ],
  names:    { z1: 'Sam', z3: 'Alex' },          // Assigned to, by zone
  weekStart: 0,                                  // 0 Sunday, 1 Monday, 6 Saturday
  daily:    { key: '2026-12-24', done: { z1d0: true, z2d4: true } },
  weekly:   { key: '2026-12-20', done: { z2w1_0: true } },
  active:   'z1'                                 // the open tab
}
```

`src/types/app.d.ts` describes the same shape for VS Code's autocomplete ([[src/types/app.d.ts]]).

| Part | What it is | Changed by |
|---|---|---|
| `zones` | The lists themselves, a copy of [[DEFAULT_ZONES]] made by [[buildDefaults]] | edit mode, Restore |
| `names` | What's typed in **Assigned to** for each zone | typing, Rotate zones |
| `weekStart` | The day weekly lists clear | settings |
| `daily`, `weekly` | Which chores are checked, and which day or week that's for | taps, the reset, Clear |
| `active` | Which zone tab is open, so the app reopens where you left it | tapping a tab |

## Checks are kept apart from the lists

A chore's checked state isn't stored on the chore. It's in `daily.done` or `weekly.done`, keyed by the chore's id. That's what makes the reset so simple: [[rollover]] replaces the whole `done` object with an empty one, and the lists themselves are never touched. See [[the-schedule|When the lists clear]].

The `key` beside each `done` says which day (or which week) those checks belong to. When it no longer matches today, they're stale and get cleared.

## Loading, and when storage isn't there

[[load]] reads the text, turns it back into an object, and uses it if it has `zones`. Anything else (nothing saved yet, or text that isn't valid) gives a fresh start: the default lists, no names, week starting Sunday, nothing checked, Zone 1 open.

[[save]] is wrapped so that a phone which refuses to store (private browsing, storage full) still runs the app; the changes just aren't kept for next time.

## Limits worth knowing

- **One phone only.** The data is in this browser on this phone. Two family phones each keep their own checks.
- **No backup.** Clearing the browser's data for the site, or uninstalling, loses the lists and names.
- **No version on the data.** The storage key ends in `v1`, but [[load]] doesn't check a version or move older data into a new shape. If the shape ever changes, `load` is where that would go.

These are on the [review list](#/issues).
