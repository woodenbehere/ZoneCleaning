---
title: The four zones
summary: How the paper sheets became DEFAULT_ZONES, how buildDefaults gives every chore an id, and why each phone keeps its own copy of the lists.
shots: 390-light-6-sample-z1 390-light-6-sample-z2 390-light-6-sample-z3 390-light-6-sample-z4
---
The app began as four handwritten sheets, one per zone, each with a Daily and a Weekly list. [[DEFAULT_ZONES]] in [[data/0010-default-zones.js]] is those sheets, typed in:

| Zone | Name on the tab | Colour | Daily | Weekly |
|---|---|---|---|---|
| 1 🍽️ Kitchen | Kitchen | orange `#d4683a` | 8 chores | 3 chores |
| 2 🛁 Bathroom | Bathroom | blue `#3a7ca5` | 8 chores | 1 chore and 2 groups (windows, dusting) |
| 3 🛋️ Dining / Living Room & Floors | Living | purple `#7a5ea8` | 10 chores | 8 chores |
| 4 🐓 Outside | Outside | green `#3f8a4e` | 9 chores and 1 group (the animals) | 3 chores |

A few things were tidied on the way in: *Vaccum* became *Vacuum*, and the Bathroom sheet's line hidden by glare was read as *Wipe down wall around toilet*. Two things were kept exactly as on the sheets: *Vacuum living room rug* is on both of Zone 3's lists, and *Clean windows* and *Dust* sit on the Bathroom's weekly list even though they're for the rest of the house.

## Two kinds of chore

In [[DEFAULT_ZONES]] a chore is written one of two ways:

```js
'Wipe down stove',                                                  // a plain chore
{ t: 'Feed and water the animals', sub: ['Cat', 'Dogs', 'Chickens', 'Pigs'] },   // a group
```

A **group** is one line on screen with its sub-chores indented under it. It's the sub-chores that get checked; the group's box shows whether all, some or none of them are done.

## From sheets to lists: ids

Checking a chore has to be remembered by something that doesn't change when the wording does. [[buildDefaults]] turns the sheets into the app's lists, giving every chore an **id** made from its place: zone, list, position.

| Chore | id |
|---|---|
| Kitchen, Daily, first chore | `z1d0` |
| Bathroom, Weekly, 2nd item (*Clean windows*, a group) | `z2w1` |
| …its first sub-chore, *Front door* | `z2w1_0` |
| A chore added in edit mode | `t` and a code from the clock, e.g. `tmabc12` ([[newId]]) |

It also fills in `short`, the name on the tab: only Zone 3 has one (*Living*), the others use their full name.

```try
id: zone-ids
title: Every chore's id
kind: rules
show: buildDefaults
inputs: Kitchen = 0 | Bathroom = 1 | Living = 2 | Outside = 3
ideas: Change the separator `_` to `.` and see how sub-chore ids change | Put a new chore at the top of the list: add `DEFAULT_ZONES[input].daily.unshift('New chore');` as the first line under Try it, and watch every daily id after it move along one (the reason ids are on the review list) | Give the zone a short name for its tab: add `DEFAULT_ZONES[input].short = 'Mine';` as the first line under Try it
---
const z = buildDefaults()[input];
const rows = [];
for (const freq of ['daily', 'weekly'])
  for (const t of z[freq]) {
    rows.push([freq, t.id, t.t]);
    for (const s of t.sub || []) rows.push([freq, s.id, '  ↳ ' + s.t]);
  }
print(`${z.icon} ${z.name} (tab: ${z.short}), colour ${z.color}`);
table(rows, ['List', 'id', 'Chore']);
```

## Each phone keeps its own copy

[[buildDefaults]] runs only when there's nothing saved yet (and when **Restore original lists** is pressed). After that, the lists live in the saved data, so edit mode can change them. That has a consequence worth knowing:

- **Changing [[DEFAULT_ZONES]] doesn't change a phone that already has the app.** Its lists were copied on the first visit. To pick up new starting lists, that phone presses **Restore original lists**, which also undoes its own edits.
- Because ids come from position, inserting a chore in the middle of a sheet moves the ids of the chores after it. Today's checks are kept by id, so after a Restore they could land on different chores until the next reset. It's listed on the [review list](#/issues).

!shot 390-light-6-sample-z3 | Each zone's colour runs through its banner, bar and boxes
