/* Moh Studi! service worker.
   The version comes from version.js, so a bump there makes the browser install
   this worker again and start a fresh cache. Pages and scripts are fetched from
   the network first (so updates arrive at once) and kept for offline use. */
importScripts('version.js');
var CACHE = 'moh-studi-' + self.MOH_VERSION;
var CORE = ['./', 'index.html', 'version.js', 'manifest.json', 'assets/moh-loader.js', 'assets/moh-pwa.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-48.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(CORE.map(function (u) {
      return fetch(u, { cache: 'no-cache' }).then(function (r) { if (r.ok) return c.put(u, r); }).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('moh-studi-') === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  var same = url.origin === self.location.origin;
  var isImg = req.destination === 'image' || req.destination === 'font';
  if (same && !isImg) {
    // network first, cache as fallback (offline)
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(function (r) {
      if (r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return r;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (m) {
        return m || (req.mode === 'navigate' ? caches.match('index.html') : Response.error());
      });
    }));
  } else if (isImg || url.hostname.indexOf('fonts.') === 0) {
    // images and fonts rarely change: cache first
    e.respondWith(caches.match(req).then(function (m) {
      return m || fetch(req).then(function (r) {
        if (r.ok || r.type === 'opaque') { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
        return r;
      });
    }));
  }
});
