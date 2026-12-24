---
title: The settings sheet
summary: Opening and closing it, and the week start, rotate, clear and restore settings.
shots: 390-light-5-settings
---
See [[editing-and-settings|Edit mode, names and settings]] for a table of the settings and a live example of rotating.

@@ ^
**`sheet`** is the dark backdrop that holds the sheet.

@@ "$('#setBtn').onclick = () => {"
**⚙️** opens it, first setting the week-start menu to the saved day.

@@ "$('#closeSheet').onclick"
**Done** closes it.

@@ "sheet.onclick = e => {"
So does tapping the backdrop. The check `e.target === sheet` means a tap on the sheet itself, which is inside the backdrop, doesn't close it.

@@ "$('#weekStart').onchange = e => {"
**Week starts on.** Saves the day (`+` turns the menu's text value into a number), then sets the weekly key to the new week straight away, so the change doesn't clear this week's checks. See [[the-schedule|When the lists clear]].

@@ "$('#rotateBtn').onclick = () => {"
**Rotate zones.** Builds a new set of names where each zone gets the name of the zone before it (`(i + 1) % 4` wraps Zone 4 round to Zone 1), replaces the old set, and says so.

@@ "$('#clearDay').onclick = () => {"
**Clear today's checks** empties `daily.done` (all zones). It doesn't ask first.

@@ "$('#clearWeek').onclick = () => {"
**Clear this week's checks** does the same for `weekly.done`.

@@ "$('#restore').onclick = () => {"
**Restore original lists** asks first, with the browser's own OK / Cancel box, then rebuilds the lists with [[buildDefaults]]. Names, checks and the week start are kept. Checks are matched by id, so a check on a chore that's still in the default lists comes back ticked.
