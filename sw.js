const CACHE_NAME = "calorie-quest-v102";
// Everything the app needs offline. Stored when the service worker is installed.
const FILES = ["./", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "fonts/rajdhani-latin-600-normal.woff2", "fonts/rajdhani-latin-700-normal.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(c => c.addAll(FILES.map(f => new Request(f, {cache: "reload"}))))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", e => {
  // The origin is shared with other GitHub Pages projects: only delete this app's own caches
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k.startsWith("calorie-quest-") && k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  // Calls to the AI providers go straight to the network and are never handled or stored here
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  const root = new URL("./", self.location).pathname;
  if (url.pathname === root || url.pathname === root + "index.html") {
    // The page itself: newest version from the network, saved copy when offline
    e.respondWith(
      fetch(url.href, {cache: "no-cache"}).then(res => {
        if (res.ok) {
          const clone = res.clone();
          e.waitUntil(caches.open(CACHE_NAME).then(c => c.put("./", clone)));
        }
        return res;
      }).catch(() => caches.match("./"))
    );
    return;
  }
  e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request)));
});
