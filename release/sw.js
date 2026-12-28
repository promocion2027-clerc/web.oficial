const CACHE_NAME = "clerc-recuerdos-v1.2.0";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./pwa.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "../assets/images/logo-negro.jpeg",
  "../assets/images/promocion-2027.svg",
  "../assets/images/logo-ilustrativo.webp",
  "../assets/images/quinto-secundaria.svg",
  "../assets/images/logo-institucional.webp"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(APP_SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys
          .filter(function (key) { return key.startsWith("clerc-recuerdos-") && key !== CACHE_NAME; })
          .map(function (key) { return caches.delete(key); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then(function (cached) {
      if (cached) return cached;

      return fetch(request).then(function (response) {
        if (response.ok && response.type === "basic") {
          return caches.open(CACHE_NAME)
            .then(function (cache) { return cache.put(request, response.clone()); })
            .then(function () { return response; });
        }
        return response;
      }).catch(function (error) {
        if (request.mode === "navigate") {
          return caches.match("./index.html").then(function (fallback) {
            if (fallback) return fallback;
            throw error;
          });
        }
        return caches.match(request).then(function (fallback) {
          if (fallback) return fallback;
          throw error;
        });
      });
    })
  );
});
