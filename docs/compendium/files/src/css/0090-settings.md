---
title: The settings sheet
summary: The darkened backdrop and the sheet that sits at the bottom of the screen.
shots: 390-light-5-settings
---
@@ ^
**The backdrop** covers the whole screen in 45% black, above everything but the toast (`z-index: 20`). It's hidden (`display: none`) until `open` is added, and then lays the sheet at the bottom, centred.

@@ ".sheet {"
**The sheet**: the card colour, full width up to 640 pixels, with rounded top corners and padding for the home bar. It appears at once; there's no slide-up animation.

@@ ".opt {"
**Each setting**: its name (and a muted explanation under it) on the left, its menu or button on the right, with a line between settings. `:last-of-type` removes the line after the last one. That works because the settings are the sheet's only `div`s, and `:last-of-type` counts by element type, not by class.

@@ ".opt select,"
The menu and buttons share one look; **Restore** has red text as a warning.

@@ ".close {"
**Done**: a full-width dark button.
