Found by hand while writing this book. Each says where to look and what could be done. Nothing here has been changed in the app yet.

## [high] [Data safety] Removing a chore in edit mode doesn't ask first, and can't be undone
In edit mode, tapping a red ✕ removes the chore (or a whole group with its sub-chores) at once ([[checklist/0330-taps.js]]). The ✕ sits at the right edge of every row, where a thumb scrolling the list can easily land. The only way back is **Restore original lists**, which also throws away every other edit.

**Fix:** ask before removing (*Remove "Dust" and its 6 sub-chores?*), or show the toast with an **Undo** button for a few seconds and keep the removed chore until it fades.

## [medium] [Data safety] Clear today's and this week's checks don't ask first
**Clear today's checks** and **Clear this week's checks** empty every zone's list straight away ([[settings/0500-settings-sheet.js]]). On a shared phone, one stray tap clears everyone's progress for the day or week. Restore asks first; these don't.

**Fix:** a confirm (*Clear all 23 checks for today?*), or an Undo in the toast.

## [medium] [Lists] Changing the default lists doesn't reach phones that already have the app
[[buildDefaults]] copies [[DEFAULT_ZONES]] into the saved data only on the first visit and on Restore ([[core/0110-saved-data.js]]). After a chore is added to the sheets in the code, a phone already using the app won't see it until someone presses **Restore original lists**, which also undoes that phone's own edits.

**Fix:** keep the user's edits separately (added chores, removed ids), and build the lists from the current defaults plus those edits on each load. Or, more simply, on load add any default chore whose id isn't in the saved lists and hasn't been removed.

## [medium] [Lists] Chore ids come from position, so changing the defaults moves them
Default ids are made from each chore's place: `z1d3` is the Kitchen's fourth daily chore ([[buildDefaults]]). Insert a chore in the middle of a list in [[DEFAULT_ZONES]], and every chore after it gets a new id. After a Restore, today's checks (kept by id) would then show against the wrong chores until the next reset. The live example in [[the-zones|The four zones]] shows the ids moving.

**Fix:** give each default chore a fixed id in the data (`{ id: 'k-stove', t: 'Wipe down stove' }`), or only ever add new chores at the end of a list.

## [medium] [Saved data] No backup, and no way to move to a new phone
Everything is in the browser's storage on one phone ([[save]]). Clearing the browser's data, uninstalling, or a new phone loses the edited lists and names. Two family phones can't share checks.

**Fix:** a Backup button that saves `state` as a file and a Restore-from-file button, as the prayer apps have. Sharing between phones would need a server and is a much bigger change.

## [medium] [Accessibility] Chores aren't real checkboxes
Each chore is a `<div>` that answers clicks ([[listHTML]]). A screen reader doesn't announce it as a checkbox or say whether it's ticked, and it can't be reached with a keyboard or a switch. The tabs are real buttons, but the dot that shows progress has no text.

**Fix:** add `role="checkbox"`, `aria-checked="true|false|mixed"` (mixed for a half-done group) and `tabindex="0"` to each row, and answer Space and Enter; give the dot a hidden label such as *started* or *done*.

## [low] [Saved data] No version on the saved data
The storage key is `zoneCleaning.v1`, but [[load]] accepts anything with `zones` and doesn't fill in fields that might be missing from older data. The shape has never changed, so nothing is wrong today; the first change to it would need a migration written from scratch.

**Fix:** save a `version` number in `state`, and in [[load]] bring older data up to date step by step before using it.

## [low] [Wording] "Resets each morning" means midnight
The Daily list's subtitle says **Resets each morning** ([[render]]), but [[rollover]] clears it at midnight. Someone ticking a chore at 12:30 am will see it count for the new day.

**Fix:** say *Resets at midnight*, or move the day's start to, say, 4 am by subtracting a few hours before making the day key in [[dayKey]].

## [low] [Edit mode] Chores can't be renamed, moved, or given sub-chores
Edit mode can only add a chore to the end of a list and remove one ([[edit/0400-edit-mode.js]]). Fixing a typo means removing and re-adding (losing the chore's place), and a new group with sub-chores can't be made at all.

**Fix:** tap a chore's text in edit mode to rename it; up and down arrows (or drag) to move; an Add box under each group for sub-chores.

## [low] [Install] No install instructions on iPhone
The ⬇️ button only appears when the browser sends `beforeinstallprompt` ([[app/0610-install-offline.js]]), which iPhone Safari never does. iPhone users get no hint that the app can be installed.

**Fix:** on iPhone Safari, when not already installed (`navigator.standalone` is false), show a one-time note: *Tap Share, then Add to Home Screen*. The prayer apps have install steps that could be copied.

## [low] [Lists] Two chores from the paper sheets may be in the wrong place
Kept exactly as on the sheets ([[data/0010-default-zones.js]]): *Vacuum living room rug* is on both of Zone 3's lists, and *Clean windows* (front door, living room, bedroom) and *Dust* (fans, entertainment center, bookshelves…) are on the **Bathroom's** weekly list though none of them are in the bathroom. That may be on purpose (sharing the work out evenly), or a copying slip on the sheets.

**Fix:** ask the family; move them in [[DEFAULT_ZONES]] if needed (at the end of a list, because of the id issue above).

## [low] [Icon] The maskable icon's tiles touch the crop circle
The manifest offers `icon-512.png` as the `maskable` icon ([[manifest.webmanifest]]). Android may cut maskable icons to a circle 80% of the icon's width; the corners of the four tiles reach just past it, so on a round icon their outer corners are clipped slightly.

**Fix:** a separate maskable icon with the tiles drawn about 10% smaller.

## [low] [Tidiness] Small leftovers
- Removing a chore leaves its id in `done` until the next reset ([[checklist/0330-taps.js]]). Harmless, as nothing counts an id that isn't in a list.
- The top comment in [[sw.js]] says to bump the version by hand; [[tools/version.mjs]] does it now.
- The progress dot's class is `ring`, but it's drawn as a filled dot ([[src/css/0070-tabs.css]]).
- `e.stopPropagation()` in the ✕ handler does nothing useful, as the handler returns straight after.
