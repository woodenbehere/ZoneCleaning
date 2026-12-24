---
title: Install and offline
summary: The ⬇️ button, and registering the service worker.
---
See [[install-and-offline|Installing, offline and start-up]].

@@ ^
**`deferred`** holds the browser's install offer until the button is tapped.

@@ "window.addEventListener('beforeinstallprompt', e => {"
When the browser is ready to offer installing (Android Chrome and desktop Chrome do this; iPhone Safari never does), stop it showing its own banner, keep the offer, and show the ⬇️ button.

@@ "$('#installBtn').onclick = async () => {"
**⬇️** shows the browser's install prompt and waits for the answer. Either way, the offer can't be used twice, so it's forgotten and the button hidden.

@@ "if ('serviceWorker' in navigator)"
Once the page has loaded, register [[sw.js]] if the browser supports service workers. A failure (opened from a file, say) is ignored: the app works, just not offline.
