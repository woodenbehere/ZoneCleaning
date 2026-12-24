---
title: The smoke test
summary: Walks through the app in headless Chrome at three widths, light and dark, and fails on any error.
---
See [[build-and-tools|The build and the tools]].

@@ ^
Finds Playwright (which drives a browser from code) and Chrome, and makes a folder for the screenshots.

@@ "const server"
A tiny web server for the project folder, on a free port, so the page loads as it does on GitHub Pages, service worker and all.

@@ "for (const width of"
For each width (344, 390, 884) and each theme (light, dark), in a fresh browser with Google Fonts blocked (the test machine may not reach them). Any script error, or error in the console, is a problem. `step()` runs one part of the walk and notes it as a problem if it fails, so one failure doesn't hide the rest. `shot()` takes a screenshot; for a full-page one it lets the tab bar sit at the end of the page, where it would be after scrolling down. If the app has a PIN screen (this one doesn't), it creates a PIN. **The footer** must show the version in `sw.js`.

@@ "/* ---- Zone Cleaning walk-through ---- */"
**The walk-through:**

- **Tick the first daily chore** and check *Today* went up by one; **reload** and check it's still ticked.
- **Tick a group** (the Bathroom's *Clean windows*) and check its count shows all done.
- **Finish the Kitchen's daily list** and check for the **All done** badge and the message.
- **Edit mode**: add *Smoke test chore*, check it's there, remove it, check it's gone.
- **Assigned to**: type a name, reload, check it was kept, then empty it again.
- **Settings** opens and closes.
- **A new day**: set the daily key to an old date and redraw; daily checks must be gone and weekly ones kept. **A new week**: the same for the weekly key.

@@ "/* sample progress for the compendium"
**Sample progress** for this book's screenshots: some chores ticked in every zone (all of the Kitchen's daily list, every other Bathroom chore, and so on), no names, then a full-page screenshot of each zone.

@@ "await browser.close()"
Any problems are listed and the test fails; otherwise it reports how many runs passed.
