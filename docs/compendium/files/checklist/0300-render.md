---
title: render
summary: Draws the whole screen from state: the date, the totals, the tabs and the open zone.
shots: 390-light-1-home 390-light-6-sample-z1 884-light-6-sample-z1
---
Every change ends here. See [[the-checklist|Drawing the screen and answering taps]].

@@ ^
**`render()`** starts with [[rollover]], so yesterday's checks are gone before anything is counted. Then the date in the header, in the phone's language (`toLocaleDateString` with the weekday, month and day: *Thursday, December 24*).

@@ render / // Summary
**Today and This week.** For every zone, [[tally]] the daily and weekly lists and add them up; write `done/total` and set each bar's width with [[pct]].

@@ render / // Tabs
**The tabs.** One button per zone, marked `active` if it's the open one, with a dot: `full` (green) when the zone's daily list is finished, `some` (amber) when started, plain (grey) otherwise. The `a.total &&` keeps an empty list from counting as finished. Each button carries `data-tab` for the tap handler.

@@ render / // Zone view
**The open zone.** Finds it by `state.active`; `Math.max(0, …)` falls back to the first zone if the saved id isn't found (`findIndex` gives −1). Sets `--zc` to the zone's colour, so everything styled with it changes at once.

@@ render / $('#main').innerHTML
Writes the banner (emoji, *Zone n*, the name), the **Assigned to** box with the saved name, and the two lists from [[listHTML]]. The Weekly list's subtitle names the day it resets, from `weekStart`.

The name box is redrawn with each render, which is why typing in it doesn't call render (see [[edit/0400-edit-mode.js]]).
