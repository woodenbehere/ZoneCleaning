---
title: Drawing the screen and answering taps
summary: How render draws everything from state, how listHTML builds a list, and how one click listener handles every tap.
shots: 390-light-2-bathroom 390-light-6-sample-z2
---
The app has one rule for the screen: **state changes, then [[render]] draws everything again from it.** No part of the screen is patched by hand. A tap changes `state`, calls [[save]], and calls [[render]]. That keeps what you see and what's saved from ever disagreeing.

## render, step by step

1. **[[rollover]]**, so stale checks are cleared before anything is counted.
2. **The date** in the header, in the phone's own language.
3. **Today** and **This week**: the totals over all zones, and the bars.
4. **The tabs**: one button per zone with its emoji, *Zone n*, the short name, and the dot.
5. **The open zone**: sets the CSS variable `--zc` to the zone's colour (so the banner, bars, boxes and badge all follow it), then writes the banner, the Assigned to box, and the two lists from [[listHTML]].

The whole thing is small enough that redrawing it on every tap costs nothing you'd notice.

## listHTML: one list

[[listHTML]] builds one card: the title (*Daily* or *Weekly*), its subtitle, the count or **All done**, the thin bar, the rows, and in edit mode the Add box. Each row carries what a tap needs to know, in `data-` attributes:

| Row | Attributes | Box |
|---|---|---|
| A plain chore | `data-leaf="z1d3" data-freq="daily"` | ticked if its id is in `done` |
| A group | `data-group="z4d9" data-freq="daily"` | ticked if all sub-chores are, a dash (`partial`) if some are |
| A sub-chore | `data-leaf="z4d9_2" data-freq="daily"` | like a plain chore, indented |
| In edit mode, a ✕ | `data-del="…" data-freq="…"` (and `data-parent` for a sub-chore) | |

```try
id: list-html
title: The HTML for a small list
kind: logic
show: listHTML
inputs: Normal = 0 | Edit mode = 1
ideas: Tick both sub-chores and see the group's class change from `partial` to `checked` | Give a chore a name with a `<` in it and see esc turn it into `&lt;`
---
editing = !!input;
const z = { daily: [
  { id: 'a', t: 'Walk the dog' },
  { id: 'b', t: 'Feed', sub: [{ id: 'b_0', t: 'Cat' }, { id: 'b_1', t: 'Pigs' }] },
] };
state = { daily: { key: '', done: { a: true, b_1: true } } };
print(listHTML(z, 'daily', 'Daily', 'Resets each morning').replace(/<svg[^]*?<\/svg>/g, '<svg…/>'));
```

## One listener for every tap

[[checklist/0330-taps.js]] puts a single click listener on the whole page. For each tap it asks, in order, *what was tapped?* using `closest()`:

1. **A tab** → open that zone, scroll to the top.
2. **A ✕** (edit mode) → remove that chore, or that sub-chore from its group.
3. **A chore or sub-chore** → toggle its id in `done`, then [[celebrate]].
4. **A group** → tick all its sub-chores, or untick them all if they were all ticked; then [[celebrate]].

Each ends with [[save]] and [[render]]. Steps 3 and 4 do nothing in edit mode, so a stray tap while deleting can't tick anything.

The group rule in step 4 is worth a closer look, because a half-done group goes **forward** (to all ticked), not back:

```try
id: group-tap
title: What tapping a group does
kind: rules
ideas: Make a half-done group clear instead: change `every` to `some` and see the middle rows flip | Add a fifth animal to the group and check every row still makes sense
---
// the same rule as the click handler in checklist/0330-taps.js
const tapGroup = (subs, done) => {
  const all = subs.every(s => done[s]);
  const after = { ...done };
  subs.forEach(s => { if (all) delete after[s]; else after[s] = true; });
  return after;
};
const subs = ['Cat', 'Dogs', 'Chickens', 'Pigs'];
const show = d => subs.map(s => (d[s] ? '☑' : '☐')).join(' ');
const cases = [{}, { Cat: true }, { Cat: true, Pigs: true, Dogs: true }, { Cat: true, Dogs: true, Chickens: true, Pigs: true }];
table(cases.map(d => [show(d), show(tapGroup(subs, d))]), ['Before the tap', 'After']);
```

!shot 390-light-2-bathroom | Clean windows ticked as a group; Dust untouched

## Safe text

Chore names and the Assigned to name are things people type, and they go into HTML. [[esc]] replaces the five characters that mean something in HTML, so typed text always shows as text:

```try
id: esc
title: What esc does to typed text
kind: rules
show: esc
ideas: Remove `'"'` from the pattern and see how a name with a quote would break the Assigned to box's `value="…"` | Try an emoji: it passes through untouched
---
const samples = ['Wipe down stove', 'Tidy <living room>', 'Sam & Alex', 'Mom\'s "special" job', '🐓 Chickens'];
table(samples.map(s => [s, esc(s)]), ['Typed', 'Put in the page']);
```

## The message

[[toast]] shows a short message in a pill at the bottom of the screen for 1.8 seconds. If a second message comes before the first has gone, the first timer is cancelled so the new one gets its full time.
