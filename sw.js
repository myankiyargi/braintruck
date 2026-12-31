// Önce internet, olmazsa önbellek: güncellemeler hemen gelir, çevrimdışı da açılır.
const CACHE = 'braintruck-v1';
const FILES = ['./', 'index.html', 'logo.jpg', 'manifest.json', 'icon-192.png', 'icon-512.png',
  ...['config', 'daily', 'generators', 'gunturu', 'lang', 'main'].map((n) => `src/${n}.js`), 'src/styles.css'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
