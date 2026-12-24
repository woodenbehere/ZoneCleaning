---
title: The toast
summary: The pill-shaped message above the tab bar.
shots: 390-light-3-kitchen-done
---
@@ ^
**The toast**: a dark pill centred 90 pixels from the bottom (just above the tab bar), invisible and 20 pixels lower until `show` is added. It can't be tapped (`pointer-events: none`), so it never gets in the way of a chore beneath it.

@@ ".toast.show {"
**Shown**: fully visible and in place. The `transition` on the rule above makes it fade and rise over a quarter of a second, and sink and fade back the same way.
