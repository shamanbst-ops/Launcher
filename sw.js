self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  try {
    const url = new URL(e.request.url);
    if (url.origin !== self.location.origin) return;
    if (e.request.method !== 'GET') return;
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
  } catch (err) {
    return;
  }
});
