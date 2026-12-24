---
title: Counting progress
summary: leaves, tally and pct.
shots: 390-light-6-sample-z2
---
See [[counting-progress|Counting what's done]] for live examples.

@@ ^
**`leaves(list)`** flattens a list to what can be ticked: a group is replaced by its sub-chores, a plain chore stays as it is. A group left with no sub-chores (`sub` empty) counts as a plain chore.

@@ tally
**`tally(list, done)`** counts the leaves, and how many of their ids are in `done`. Used for the totals, the tab dots, each list's count, and [[celebrate]].

@@ pct
**`pct(a, b)`** is `a` out of `b` as a whole percentage, for bar widths. An empty list gives 0 rather than dividing by zero.
