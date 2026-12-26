/* Elisabeth's Kitchen Service Worker — Offline-First & Smart Media Cache Auto-Purge */
const STATIC_CACHE = 'ek-static-v0.3.0';
const MEDIA_CACHE = 'ek-media-v0.3.0';
const MAX_MEDIA_ENTRIES = 40; // ~25 MB ceiling with compressed WebP/JPEG

const CORE_ASSETS = [
  '/app/login',
  '/app/shared/style.css',
  '/app/shared/storage.js',
  '/app/shared/auth.js',
  '/app/shared/wa-helper.js',
  '/app/shared/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== STATIC_CACHE && k !== MEDIA_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

async function trimMediaCache() {
  const cache = await caches.open(MEDIA_CACHE);
  const keys = await cache.keys();
  if (keys.length > MAX_MEDIA_ENTRIES) {
    const excess = keys.length - MAX_MEDIA_ENTRIES;
    for (let i = 0; i < excess; i++) {
      await cache.delete(keys[i]);
    }
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  if (req.destination === 'image') {
    event.respondWith(
      caches.open(MEDIA_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const fresh = await fetch(req);
        if (fresh && fresh.ok) {
          cache.put(req, fresh.clone());
          trimMediaCache();
        }
        return fresh;
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req))
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'PURGE_MEDIA_CACHE') {
    caches.delete(MEDIA_CACHE);
  }
});
