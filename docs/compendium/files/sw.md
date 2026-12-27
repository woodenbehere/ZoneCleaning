---
title: The service worker
summary: Keeps the app working offline, picks up new versions, and holds the version number.
---
See [[install-and-offline|Installing, offline and start-up]].

@@ ^
**`VERSION`** is the one place the version number is written. [[tools/version.mjs]] raises it and the build copies it into the footer. The cache is named after it, so a new version means a new cache.

**`ASSETS`** are the files saved for offline use: the page, the manifest and the three icons. (The top comment, about bumping the version by hand, dates from before the version tool.)

@@ "self.addEventListener('install'"
**Install**: save the assets in the new cache, then take over at once (`skipWaiting`) rather than waiting for every open copy of the app to close.

@@ "self.addEventListener('activate'"
**Activate**: delete this app's own older caches (names starting `zonecleaning-v`, checked by **`OWN_CACHE`**), and take charge of open pages straight away (`clients.claim`). All the Parden Web Apps share one address, `woodenbehere.github.io`, and so one set of caches; clearing only its own means an update to this app no longer deletes the other apps' offline copies, or the Code Compendium's.

@@ "// Network first"
**Every request.** Anything but a plain fetch (`GET`) is left to the browser. So are requests for the Code Compendium, which has its own service worker.

Otherwise, **network first**: fetch from the internet, and if that works, keep a copy of anything from this site in the cache and hand back the answer. If the fetch fails (no signal), answer from the cache, or with the page itself if that file was never cached.
