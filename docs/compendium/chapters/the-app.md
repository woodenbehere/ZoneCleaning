---
title: What the app does
summary: A tour of Zone Cleaning from the user's side, with the part of the code behind each thing you see.
shots: 390-light-1-home 390-light-6-sample-z4
---
Zone Cleaning turns four handwritten chore sheets into a checklist on the phone. Each sheet was one **zone** of the house, with a **Daily** list and a **Weekly** list. The app keeps that shape exactly.

## The screen, top to bottom

| What you see | What it is | Where in the code |
|---|---|---|
| **Zone Cleaning** and today's date | The header. The date is written in the phone's own language. | [[render]] |
| ⬇️ ✏️ ⚙️ | Install (only shown when the phone offers it), edit mode, settings. | [[app/0610-install-offline.js]], [[edit/0400-edit-mode.js]], [[settings/0500-settings-sheet.js]] |
| **Today** and **This week** | Chores checked across all four zones, with a bar. | [[render]], [[tally]] |
| The coloured banner | The open zone: its number, name and emoji, and an **Assigned to** box. | [[render]] |
| **Daily** and **Weekly** | The zone's two lists, each with a count or an **All done** badge and a thin bar. | [[listHTML]] |
| The tabs along the bottom | One per zone. The dot is grey, amber (started) or green (daily list done). | [[render]] |
| The footer | Parden Web Apps, the version, and the email and Venmo links. | [[src/index.template.html]] |

!shot 390-light-1-home | A first visit: nothing checked yet

## What happens on its own

- **Daily lists clear at midnight.** Every daily check is gone when a new day starts.
- **Weekly lists clear on your chosen day** (Sunday unless changed in settings).
- If the app is left open overnight, it notices within a minute. If it's reopened from the background, it checks at once.

The chapter [[the-schedule|When the lists clear]] explains how.

## What a tap does

- **A chore** toggles: tick it, tap again to untick.
- **A group** such as *Feed and water the animals* has sub-chores. Tapping the group ticks every sub-chore, or unticks them all if they were all ticked. Its box shows a dash when only some are done, and a count like `2/4`.
- **Finishing a list** shows a message (*🍽️ Kitchen daily list done!*) and gives a short buzz on phones that can.

!shot 390-light-6-sample-z4 | Outside, partly done: the animals are a group with four sub-chores

## Changing things

- **Edit mode** (✏️) puts a red ✕ beside every chore and an Add box under each list.
- **Assigned to** holds a name per zone. **Rotate zones** in settings moves each name to the next zone, so the kitchen person takes the bathroom next.
- **Settings** also clears today's or this week's checks, changes the day the week starts, and restores the original lists.

## What it doesn't do

Everything is kept on the phone, in the browser's storage for this site. Two phones don't share their checks, and there's no backup file. See [[saved-data|What the app saves]].
