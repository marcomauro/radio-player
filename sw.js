// ============================================
// RADIO PLAYER - Service Worker v1.0
// ============================================

const CACHE_NAME = 'radio-cache-v1';
const AUDIO_CACHE_NAME = 'radio-audio-cache-v1';

const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './css/variables.css',
  './css/base.css',
  './css/layout.css',
  './css/components.css',
  './css/responsive.css',
  './js/config.js',
  './js/utils.js',
  './js/engine.js',
  './js/storage.js',
  './js/network.js',
  './js/audio.js',
  './js/ui.js',
  './js/theme.js',
  './js/favorites.js',
  './js/sleep.js',
  './js/mediasession.js',
  './js/install.js',
  './js/info.js',
  './js/toast.js',
  './js/home.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && cacheName !== AUDIO_CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Audio streaming: network only, mai cache
  if (url.hostname === 'media.capital.it' ||
      event.request.url.includes('.mp3')) {
    event.respondWith(
      fetch(event.request).catch(() => new Response(null, {
        status: 503,
        statusText: 'Audio not available offline'
      }))
    );
    return;
  }

  // Asset statici: stale-while-revalidate
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkResponse;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting();
  if (event.data === 'clearCache') {
    caches.keys().then((names) => names.forEach((n) => caches.delete(n)));
  }
});
