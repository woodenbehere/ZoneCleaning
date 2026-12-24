---
title: Chores and boxes
summary: Rows, the tick box and its three states, sub-chores, and the edit-mode ✕ and Add box.
shots: 390-light-6-sample-z2 390-light-4-edit
---
@@ ^
Lists lose their bullets and spacing. A line between chores, none after the last.

@@ ".row {"
**A row**: the box, the text and anything after them in a line, at least 50 pixels tall (an easy target for a thumb). Text can't be selected by a long press, and a tapped row flashes light grey.

@@ ".box {"
**The box**: 26 pixels, rounded, with a border in the line colour. The tick ([[CHECK]]) is always inside it, but invisible and shrunk to 60%.

@@ ".checked .box {"
**Ticked**: the box fills with the zone's colour and the tick fades and grows in, both over 0.15 s.

@@ ".partial .box {"
**Half-done group**: the border turns the zone's colour and a short dash appears in the middle (drawn with `::after`, so there's no extra element).

@@ ".txt {"
The text takes the rest of the row. A ticked chore's text turns grey with a line through; a group's count is small and grey.

@@ "ul.sub .row {"
**Sub-chores** are indented 52 pixels, so their boxes line up under the group's text, with slightly smaller boxes and rows.

@@ ".del {"
**✕** (edit mode): a small red square at the end of the row.

@@ ".addrow {"
**The Add box** (edit mode): under a dashed line, a text box and an **Add** button in the zone's colour.
