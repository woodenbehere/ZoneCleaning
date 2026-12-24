---
title: Clearing at midnight
summary: A once-a-minute check while the app is open, and a redraw when it comes back into view.
---
[[rollover]] only runs when the screen is drawn. This file makes sure it's drawn when a day or week has turned over. See [[the-schedule|When the lists clear]].

@@ ^
**Once a minute**, compare the saved day and week keys with today's. Only if one is out of date, redraw (which clears it). So an app left open on the counter overnight is clear by 12:01.

The timer runs the whole time the page is open. It's cheap (two short strings compared), and browsers slow such timers down for pages in the background anyway.

@@ "document.addEventListener('visibilitychange', () => {"
**Back in view.** When the app comes back from the background (switching apps, unlocking the phone), redraw at once, rather than waiting up to a minute.
