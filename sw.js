/* Kiko service worker — offline-ready after the first visit */
const CACHE = 'kiko-v3';
const INDEX = new URL('./index.html', self.registration.scope).href;

const CORE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './assets/kiko.svg',
  './assets/icon.svg',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './assets/fonts/baloo-arabic.woff2',
  './assets/fonts/baloo-latin.woff2',
  './assets/emoji/1f431.svg',
  './assets/emoji/1f436.svg',
  './assets/emoji/1f42e.svg',
  './assets/emoji/1f411.svg',
  './assets/emoji/1f986.svg',
  './assets/emoji/1f981.svg',
  './assets/emoji/1f43e.svg',
  './assets/emoji/1f3a8.svg',
  './assets/emoji/1f537.svg',
  './assets/emoji/1f522.svg',
  './assets/emoji/1f34e.svg',
  './assets/emoji/2b50.svg',
  './assets/emoji/1f388.svg',
  './assets/emoji/1f36a.svg',
  './assets/emoji/1f33c.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(INDEX, copy));
          return response;
        })
        .catch(() => caches.match(INDEX).then((cached) => cached || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
