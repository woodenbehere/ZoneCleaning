---
title: Celebrate
summary: The "list done" message and buzz.
shots: 390-light-3-kitchen-done
---
@@ ^
**`celebrate(freq)`** runs after every tick. If the open zone's daily (or weekly) list is now finished, it shows a message like *🍽️ Kitchen daily list done!* and, on phones that support it, a 40-millisecond buzz (`navigator.vibrate`; iPhones don't).

It's called after unticking too, but a list can't become finished by unticking, so nothing shows then. An empty list never celebrates (`total &&`).
