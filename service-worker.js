const CACHE_NAME = "billiards-admin-cache-v1";
const urlsToCache = [
 "index.html",
   "manifest.json", 
   "admin.html",
  "adminlogin.html",
  "fixtures.html",
  "results.html",
  "table.html",
  "img/WhatsApp Image 2025-06-09 at 02.46.14.jpeg",
  "img/55736-503971883_small.mp4" 
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request).then((response) => response || caches.match("offline.html"))
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) return caches.delete(cacheName);
        })
      )
    )
  );
});
