---
title: The page template
summary: The head, header, totals, footer, tab bar and settings sheet; the build fills in the styles, script and version.
shots: 390-light-1-home 390-light-5-settings
---
The page the build fills in. Everything that never changes is written here; the zone and its lists are drawn into `<main>` by [[render]].

@@ ^
**The head.** `viewport-fit=cover` lets the page reach under the iPhone's notch and home bar (the CSS pads back in with `env(safe-area-inset-…)`). The theme colour is the app's green. The manifest, the SVG icon for browser tabs, and the PNG icon for the iPhone home screen. The `apple-mobile-web-app-…` lines make the installed app open full screen on an iPhone, titled *Zones*.

`/*@@CSS@@*/` is where [[tools/build.mjs]] puts the joined stylesheets.

@@ "<body>"
**The header**: the title, the date (filled in by [[render]]), and three round buttons: ⬇️ install (`hidden` until the browser offers it), ✏️ edit and ⚙️ settings.

**The totals**: Today and This week, each a label, a number and a bar. The `0/0` is replaced on the first render.

`<main id="main">` is empty here: [[render]] draws the zone into it.

@@ "<footer>"
**The footer**: Parden Web Apps, the version (`v@@VERSION@@`, filled in from [[sw.js]] by the build), and the email and Venmo links.

@@ "<nav class="tabs" id="tabs"></nav>"
**The tab bar**, outside the column so it can span the screen; [[render]] fills it.

@@ "<div class="sheet-bg" id="sheet">"
**The settings sheet**, hidden until ⚙️ opens it. Week starts on offers Sunday (0), Monday (1) and Saturday (6): the numbers are JavaScript's day-of-week numbers. Then Rotate, the two Clear buttons, Restore (in red), and Done. The buttons are wired in [[settings/0500-settings-sheet.js]].

@@ "<div class="toast" id="toast"></div>"
**The toast**, empty until [[toast]] puts a message in it; then the script, filled in by the build at `/*@@JS@@*/`. Being at the end of the page, it runs after all the markup above exists.
