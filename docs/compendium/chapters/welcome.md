---
title: Welcome to the compendium
summary: What this book is, how it's organised, and the quickest ways to find your way around.
shots: 390-light-6-sample-z2
---
This compendium is a companion to **Zone Cleaning**. It holds every line of the app's code and explains what it does, from the four zones copied off the paper sheets to the check mark that turns a chore grey.

It's built from the app's own source files each time the app is released, so the code you read here is always the code that's running on your phone. When a file changes, any explanation written for the old version is flagged **needs review** until it has been re-read and updated.

## How the book is organised

The book follows the app, not the folders on disk, though the two mostly line up:

| Part | What's in it |
|---|---|
| 📖 **Start here** | What the app does, how the code is laid out, how it's built, and a short primer on the JavaScript it uses. |
| 🏠 **The zones** | The four zones and their chores, how they become the lists on screen, and everything the app saves. |
| ✅ **The checklist and its schedule** | When the lists clear themselves, how progress is counted, how the screen is drawn, and what a tap does. |
| ✏️ **Changing things** | Edit mode, the Assigned to names and rotating them, and the settings sheet. |
| 📲 **Around the app** | Clearing at midnight, installing, working offline, and starting up. |
| 🎨 **The look** | The colours in light and dark, each zone's own colour, and every stylesheet. |

Each part opens with **concept chapters** that explain how that area works overall, followed by its **folders**. Each folder lists its files in the order they run, and every file has its own page.

## Reading a file

A file's page shows the code on the left (or on top, on a phone) and the explanation beside it. Each explanation block covers the lines from where it starts to where the next one begins; tap a block to jump to its lines. Names in the code are links: tap `tally` anywhere to see where it's defined and who uses it. The list of a file's functions (the ☰ button above the code) jumps straight to one.

Screenshots taken by the smoke test sit beside the code that draws them.

## Live examples

Some chapters have **live examples**: a piece of the app's real code in an editor, with what it does shown underneath. Change a number, a colour or a step, and the result updates as you type.

- **The top part** is the app's own code, copied from its file on every release (the names link to it). **Below `Try it`** is a little code that uses it and shows the result: a drawing, a table, or text. You can change either part.
- **Your edits are kept** on this device until you press **Reset**. The **Live examples** page in the appendices lists every example and marks the ones you've changed.
- **Mistakes are safe.** Each run happens in a sealed-off worker that can't touch the app, this page or your saved chores, and is stopped after a few seconds. A mistake shows its message and the line it's on.
- **Things to try** under each example suggests edits worth making.

Here's one to start with: the check mark the app draws in every ticked box. [[CHECK]] is a short piece of SVG, a picture written as text. The code below puts it on a box in each zone's colour.

```try
id: first-edit
title: Your first edit: the check mark
kind: art
show: CHECK
ideas: Make the tick bolder: change `stroke-width="3.2"` to `4.5` | Make it a cross instead: change the path to `M6 6l12 12M18 6L6 18` | Square off its ends: change both `round` values to `square` and `miter`
---
const colours = ['#d4683a', '#3a7ca5', '#7a5ea8', '#3f8a4e'];
const boxes = colours.map((c, i) =>
  `<g transform="translate(${i * 40},0)"><rect width="30" height="30" rx="9" style="fill:${c}"/>` +
  `<g transform="translate(4,4) scale(0.92)">${CHECK.replace('<svg', '<svg width="24" height="24"')}</g></g>`).join('');
svg(`<svg viewBox="-4 -4 162 38" width="324">${boxes}</svg>`, { caption: 'A ticked box in each zone\'s colour' });
```

## Finding things

- **Search** (⌕ at the top) finds files, functions, chapters and any word in the explanations or the code.
- **The index** in the appendices lists every function and value the app defines, A to Z.
- **What's explained so far** shows how much of each file has an explanation, and which ones need review.
- **Optimizations & corrections** lists problems and ideas found while writing this book, with where to look and how they could be fixed. None of them have been changed in the app yet.
