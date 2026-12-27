// Bump the version when you change any file so phones pick up the update.
const VERSION = "zonecleaning-v4";
const CACHE = VERSION;
/* All the Parden Web Apps share one address (woodenbehere.github.io), so they share one set of caches:
   clear only this app's own old caches, never another app's (or a compendium's). */
const OWN_CACHE = k => k.startsWith('zonecleaning-v');
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => OWN_CACHE(k) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network first (so updates show up), falling back to cache when offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // The Code Compendium next door (compendium/) has its own service worker: leave its requests alone.
  if (e.request.url.startsWith(new URL('compendium/', self.registration.scope).href)) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok && new URL(e.request.url).origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
