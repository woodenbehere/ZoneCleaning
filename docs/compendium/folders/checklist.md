---
title: Checklist
summary: Drawing the screen and its lists, and answering taps.
---
The chapter [[the-checklist|Drawing the screen and answering taps]] puts these together.

| File | What it does |
|---|---|
| [[checklist/0300-render.js]] | [[render]]: the date, the totals, the tabs and the open zone, all drawn from `state`. |
| [[checklist/0310-list-html.js]] | [[listHTML]] builds one Daily or Weekly list; [[activeZone]] finds the open zone. |
| [[checklist/0330-taps.js]] | One click listener for tabs, chores, groups and the ✕ buttons. |
| [[checklist/0340-celebrate.js]] | [[celebrate]]: the "list done" message and buzz. |

The toast, [[ui/0320-toast.js]], sits between 0310 and 0330 because that's where it was in the original script.
