---
title: The default zones
summary: DEFAULT_ZONES: the four paper sheets, typed in, with each zone's colour and emoji.
shots: 390-light-6-sample-z4
---
The starting lists. See [[the-zones|The four zones]].

@@ ^
**`DEFAULT_ZONES`** is a list of four zones. Each has:

- **`id`**: `z1` to `z4`. Used in every chore's id and as the key for its Assigned to name.
- **`name`**: shown in the banner. Zone 3 also has **`short`** (*Living*), because its full name doesn't fit on a tab.
- **`icon`**: the emoji on the tab and banner, and in the "list done" message.
- **`color`**: the zone's colour, set as `--zc` when the zone is open.
- **`daily`** and **`weekly`**: the chores. A chore is either text, or `{ t, sub }` for a group with sub-chores: the Bathroom's *Clean windows* (3) and *Dust* (6), and Outside's *Feed and water the animals* (4).

Nothing reads this directly except [[buildDefaults]], which copies it into the saved data on the first visit and on **Restore original lists**. So editing these strings changes new phones and restored lists, not lists already on a phone.

The lists match the sheets, with *Vaccum* spelled *Vacuum*. *Vacuum living room rug* is on both of Zone 3's lists, as it was on paper.
