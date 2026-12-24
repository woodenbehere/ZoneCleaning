---
title: Counting what's done
summary: leaves, tally and pct, the three small functions behind every number, bar, badge and dot on the screen.
shots: 390-light-6-sample-z2 390-light-3-kitchen-done
---
Every number on the screen comes from the same three lines in [[schedule/0210-progress.js]]:

| Function | Takes | Gives |
|---|---|---|
| [[leaves]] | a list of chores | the things that can actually be checked: each group's sub-chores, and every plain chore |
| [[tally]] | a list and the `done` set | `{ done, total }`, counted over the leaves |
| [[pct]] | two numbers | a whole percentage, and 0 when there's nothing to count |

## Why "leaves"

Think of a list as a small tree: plain chores are leaves, and a group is a branch with leaves of its own. Only leaves have their own box to tick, so only leaves are counted. *Feed and water the animals* counts as four (cat, dogs, chickens, pigs), not one, and not five.

```try
id: tally
title: Counting the Outside daily list
kind: logic
show: leaves, tally, pct
inputs: Nothing done = 0 | Some done = 1 | All done = 2
ideas: Make a group count as one chore: change `leaves` to just `list => list` (then the totals stop matching the boxes on screen) | Remove the `b ?` check in pct and try a list with no chores: `pct(0, 0)` becomes NaN
---
const z = buildDefaults()[3];          // Outside
const L = leaves(z.daily);
const done = {};
L.forEach((x, i) => { if (input === 2 || (input === 1 && i % 3 === 0)) done[x.id] = true; });
const { done: d, total } = tally(z.daily, done);
print(`${z.daily.length} lines on screen, ${total} boxes to tick. ${d} of ${total} done = ${pct(d, total)}%.`);
table(L.map(x => [x.id, x.t, done[x.id] ? '✓' : '']), ['id', 'Leaf', 'Done']);
```

## Where the numbers go

- **Today** and **This week** at the top: [[render]] adds up `tally` over every zone's daily and weekly lists. The bars are `pct` wide.
- **The dot on each tab**: the zone's daily tally. Grey for none, amber for some, green when the daily list is finished. (The weekly list doesn't affect the dot.)
- **Each list's corner**: `3 of 8` and a thin bar in the zone's colour, or the **✓ All done** badge when finished ([[listHTML]]).
- **A group's count**: `2/4`, counted directly from its sub-chores.
- **The "list done" message**: [[celebrate]] runs a tally after each tap.

```try
id: dots-and-bars
title: The tab dot and the bar, for every amount done
kind: art
show: pct
inputs: 8 chores = 8 | 10 chores = 10 | 3 chores = 3
ideas: Round down instead: change `Math.round` to `Math.floor` and see when the bar stops at 87% instead of 88% | Remove `input &&` from the `cls` line: these lists look the same, but in render it's what stops a zone with every chore removed (0 of 0) showing a green dot
---
const rows = [];
for (let d = 0; d <= input; d++) {
  const cls = input && d === input ? 'full' : d ? 'some' : 'none';
  const y = d * 26;
  rows.push(`<circle class="ring-${cls}" cx="8" cy="${y + 8}" r="5"/>` +
    `<rect class="track" x="24" y="${y + 6}" width="160" height="4" rx="2"/>` +
    `<rect x="24" y="${y + 6}" width="${1.6 * pct(d, input)}" height="4" rx="2" fill="#2f6f5e"/>` +
    `<text class="lbl" x="194" y="${y + 12}">${d} of ${input} · ${pct(d, input)}%</text>`);
}
svg(`<svg viewBox="0 0 300 ${(input + 1) * 26}" width="300">${rows.join('')}</svg>`, { caption: 'Grey, amber, green: the same rule render uses for the tab dot' });
```

!shot 390-light-3-kitchen-done | Kitchen finished: the badge, the green dot, and the message
