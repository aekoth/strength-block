/* Strength Block service worker. Bump CACHE whenever index.html, the manifest or the icons change. */
var CACHE = "sb8-v5";
var PRECACHE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-512-maskable.png", "./apple-touch-icon.png"];
var BASE = new URL("./", self.location.href).pathname;
var PRECACHE_PATHS = PRECACHE.map(function (u) { return new URL(u, self.location.href).pathname; });

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(PRECACHE.map(function (u) {
        return fetch(u, { cache: "reload" }).then(function (r) { if (r.ok) return c.put(u, r); });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function cacheable(r) { return r && (r.ok || r.type === "opaque"); }

/* cache first, then refresh the copy in the background */
function cacheFirst(req, fallbackUrl) {
  return caches.open(CACHE).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (hit) {
      var refresh = fetch(req).then(function (r) { if (cacheable(r)) c.put(req, r.clone()); return r; }).catch(function () { return null; });
      if (hit) return hit;
      return refresh.then(function (r) { return r || (fallbackUrl ? c.match(fallbackUrl) : null) || Response.error(); });
    });
  });
}

/* network first, cached copy if offline */
function networkFirst(req) {
  return caches.open(CACHE).then(function (c) {
    return fetch(req).then(function (r) { if (r.ok) c.put(req.url, r.clone()); return r; })
      .catch(function () { return c.match(req.url).then(function (hit) { return hit || Response.error(); }); });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (url.pathname === BASE + "lifters.json") { e.respondWith(networkFirst(req)); return; }
    if (req.mode === "navigate") { e.respondWith(cacheFirst("./index.html")); return; }
    if (PRECACHE_PATHS.indexOf(url.pathname) >= 0) { e.respondWith(cacheFirst(req)); return; }
    return;
  }
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(cacheFirst(req));
  }
});
