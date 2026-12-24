---
title: When the lists clear
summary: Day keys and week keys, how rollover clears the daily and weekly checks, and the three moments the app checks for a new day.
shots: 390-light-5-settings
---
The Daily list clears every day and the Weekly list clears once a week, with nothing to press. There's no timer counting down to midnight. Instead, each list's checks carry a **label** saying which day or week they're for, and whenever the screen is drawn, the app compares that label with today.

## Day keys

[[dayKey]] writes a date as text: `2026-12-24`. It reads the year, month and day in the **phone's own time zone**, so a chore ticked at 11 pm in Louisiana is still today's, not tomorrow's (as it would be in UTC).

Text in this form is handy: two keys are the same day exactly when the strings are equal.

## Week keys

[[weekKey]] gives the **day key of the first day of the week** that a date falls in. With the week starting on Sunday, every day from Sunday 20 December to Saturday 26 December 2026 has the week key `2026-12-20`.

The arithmetic is one line: `(day of the week − weekStart + 7) % 7` is how many days back the week began. The `+ 7` keeps it from going negative (JavaScript's `%` keeps the sign), and `% 7` wraps it into 0 to 6.

```try
id: week-keys
title: Which week does each day belong to?
kind: rules
show: dayKey, weekKey
inputs: Sunday = 0 | Monday = 1 | Saturday = 6
ideas: Try a week starting on Wednesday: add an input `Wednesday = 3` (the app's settings only offer the three days shown) | Take out the `+ 7` and see the keys go wrong for days before the week's start | Run it across New Year: change the start date to `new Date(2026, 11, 27)`
---
state = { weekStart: input };
const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const rows = [];
for (let i = 0; i < 14; i++) {
  const d = new Date(2026, 11, 20 + i);       // from Sunday 20 December 2026
  rows.push([names[d.getDay()], dayKey(d), weekKey(d)]);
}
print(`Week starts on ${names[input]}: weekly checks clear when the week key changes.`);
table(rows, ['Day', 'Day key', 'Week key']);
```

## rollover: clearing stale checks

[[rollover]] runs at the start of every [[render]]. It works out today's day key and week key and compares them with the keys saved beside the checks:

| Saved key | Today's key | What happens |
|---|---|---|
| `daily.key` = today | | Nothing. |
| `daily.key` ≠ today | | `daily` becomes `{ key: today, done: {} }`: every daily box is empty. |
| `weekly.key` = this week | | Nothing. |
| `weekly.key` ≠ this week | | `weekly` becomes `{ key: this week, done: {} }`. |

If anything changed, it saves. Only the checks are replaced; the lists, names and settings are untouched.

```try
id: rollover
title: Opening the app on a new day
kind: logic
show: rollover
inputs: Later today = 0 | Tomorrow = 1 | Next week = 8
ideas: Start with `weekStart: 1` and see whether "Tomorrow" crosses a week (it depends on what day today is) | Make rollover forget to save: delete the line `if (changed) save();` (the result looks the same here, but on the phone the clear wouldn't be kept until the next save)
---
const back = n => dayKey(new Date(Date.now() - n * 864e5));
// pretend the checks below were made `input` days ago
state = {
  weekStart: 0,
  daily: { key: back(input), done: { z1d0: true, z1d1: true } },
  weekly: { key: weekKey(new Date(Date.now() - input * 864e5)), done: { z2w0: true } },
};
const before = JSON.parse(JSON.stringify(state));
rollover();
const n = p => Object.keys(p.done).length;
table(['daily', 'weekly'].map(f => [f, before[f].key, n(before[f]), state[f].key, n(state[f])]),
  ['List', 'Key before', 'Checks', 'Key after', 'Checks']);
```

## When the app looks

[[rollover]] only runs when the screen is drawn, so the app draws at the moments a new day could have started:

1. **On opening.** [[app/0690-start-up.js]] draws the screen, which clears anything left from yesterday.
2. **Coming back to it.** When the app returns from the background (`visibilitychange`), it redraws.
3. **Left open past midnight.** Once a minute, a timer compares the keys with today and redraws if either is out of date ([[app/0600-auto-reset.js]]).

## Changing the week's start

**Week starts on** in settings sets `weekStart` and then sets `weekly.key` to the new week key straight away ([[settings/0500-settings-sheet.js]]). That's on purpose: without it, the next [[rollover]] would see a different key and clear the week's checks just because the setting moved. So changing the day keeps what's been done this week; the new day takes effect from the next week.

!shot 390-light-5-settings | Week starts on: Sunday, Monday or Saturday

## Two small surprises

- The Daily list's subtitle says **Resets each morning**, but it clears at midnight.
- A chore ticked after midnight but before bed counts for the new day.

Neither is wrong for a chore chart, but the subtitle is on the [review list](#/issues).
