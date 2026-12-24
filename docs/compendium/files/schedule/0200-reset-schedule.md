---
title: The reset schedule
summary: dayKey, weekKey and rollover, which clears the daily and weekly checks when their day or week has passed.
shots: 390-light-5-settings
---
How the lists clear themselves. The chapter [[the-schedule|When the lists clear]] has live examples of all three.

@@ ^
**`dayKey(d)`** writes a date as `YYYY-MM-DD` in the phone's own time zone (it reads `getFullYear`, `getMonth`, `getDate`, which are local). Months count from 0 in JavaScript, hence the `+ 1`. With no date given, it's today.

@@ weekKey
**`weekKey(d)`** gives the day key of the first day of `d`'s week, with the week starting on `state.weekStart` (0 Sunday … 6 Saturday).

It first makes a copy of the date at midnight, so the original isn't changed. Then `(getDay() − weekStart + 7) % 7` is how many days back the week began, and `setDate` steps back that far. `setDate` handles going back past the start of a month or year.

@@ rollover
**`rollover()`** compares today's keys with the keys saved beside the checks. If the day has changed, `daily` is replaced with an empty set labelled today; if the week has changed, the same for `weekly`. It saves only if something was cleared.

It runs at the start of every [[render]], so any drawing of the screen also clears stale checks. [[app/0600-auto-reset.js]] makes sure there's a drawing soon after midnight.
