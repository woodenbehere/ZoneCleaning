---
title: Installing, offline and start-up
summary: The install button, the service worker that keeps the app working without signal and picks up new versions, and the order things start in.
---
## Installing

On Android (and desktop Chrome), the browser offers to install a site that has a manifest and a service worker. It announces that with a `beforeinstallprompt` event. [[app/0610-install-offline.js]] catches the event, keeps it, and shows the ⬇️ button; tapping the button shows the browser's own install prompt, and the button hides again whatever you choose.

The manifest ([[manifest.webmanifest]]) gives the installed app its name (*Zones* under the icon), its colours, and its icons.

iPhones never send that event, so the ⬇️ button never appears there; installing is Safari's **Share › Add to Home Screen**. The app doesn't say so anywhere; that's on the [review list](#/issues).

## Working offline

[[sw.js]], the **service worker**, is a small script the browser runs apart from the page. It sits between the app and the network:

| When | What it does |
|---|---|
| **Installed** (first visit, or a new version) | Saves the page, manifest and icons in a cache named after the version, e.g. `zonecleaning-v3`. |
| **Activated** | Deletes caches with any other name, so old versions don't pile up. |
| **Every request** | Tries the network first, and keeps a copy of what comes back. With no signal, answers from the cache; anything not cached gets the page itself. |

**Network first** means a phone with signal always gets the newest page, and the cache is only the fallback. Requests for the Code Compendium (`compendium/`) are left alone, because the compendium has its own service worker.

The service worker is registered once the page has loaded, and only where the browser supports it.

## Version and updates

Because the cache's name is the version, raising `VERSION` in `sw.js` (with [[tools/version.mjs]]) makes the browser install the new service worker, which takes over straight away (`skipWaiting`, `clients.claim`) and deletes the old cache. The footer shows the same version, copied in by the build.

## Start-up order

When the page opens, the script files run in number order:

1. The zones are defined; helpers; `state` is loaded.
2. Functions are defined: the schedule, counting, drawing, the toast, celebrate.
3. Listeners are attached: taps, the Add form, the name box, the pencil, the settings sheet's buttons.
4. The midnight timer and the "back in view" listener start ([[app/0600-auto-reset.js]]).
5. The install listener and the service worker ([[app/0610-install-offline.js]]).
6. [[app/0690-start-up.js]]: the first [[render]].
