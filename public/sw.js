/* Service worker Musrix: memenuhi syarat PWA installable tanpa cache,
   selalu ambil dari jaringan supaya update tidak basi. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request).catch(() => Response.error()));
});
