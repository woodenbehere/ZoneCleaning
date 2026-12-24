---
title: The toast
summary: A short message at the bottom of the screen.
shots: 390-light-3-kitchen-done
---
@@ ^
**`toast(msg)`** puts the message in the pill at the bottom and adds `show`, which fades it in and lifts it 20 pixels ([[src/css/0100-toast.css]]). After 1.8 seconds `show` comes off again.

The timer is kept on the function itself (`toast._t`), so a second message cancels the first one's timer and gets its own full 1.8 seconds, rather than vanishing early.
