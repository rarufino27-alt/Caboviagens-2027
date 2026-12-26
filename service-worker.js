const CACHE_NAME = "cabo-viagens-reveillon-premium-v3";

const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/origem.html",
  "/destino.html",
  "/resumo.html",
  "/theme/theme.css",
  "/theme/layout.css",
  "/theme/components.css",
  "/core/global.js",
  "/core/datamanager.js",
  "/js/calculo.js",
  "/manifest.json",
  "/audio/reveillon-2027-fireworks.wav",
  "/icons/reveillon-2027-banner.jpg",
  "/icons/reveillon-2027-premium-splash.jpg",
  "/icons/reveillon-2027-splash.png",
  "/icons/cabo-viagens-logo-reveillon-2027.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(
      response => response || fetch(event.request)
    )
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(keys.map(key => caches.delete(key)));
    })
  );
});
