// Offline support: every file the games need is cached on first visit.
// Bump VERSION when files are added or removed.
const VERSION = 'defne-v26';
const FILES = [
  './', 'index.html', 'pizza.html', 'klas.html', 'voetbal.html', 'stad.html', 'stad3d.html', 'lezen.html', 'kamer.html', 'poetsen.html', 'pop.html', 'boeken.js', 'boeken/ridder-roa.jpg', 'stad.css', 'stad-kern.js', 'vendor/three.module.min.js', 'sommen.js', 'pwa.js', 'manifest.webmanifest',
  'fonts/fonts.css', 'fonts/fredoka-latin-1.woff2', 'fonts/fredoka-latin-ext-0.woff2',
  'fonts/nunito-latin-3.woff2', 'fonts/nunito-latin-ext-2.woff2',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Serve from the cache straight away, and refresh the cached copy in the background when online.
// Pages and scripts: always the newest from the internet when there is internet, the saved copy when offline.
// Everything else (pictures, fonts, libraries): the saved copy straight away, refreshed in the background.
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const page = req.mode === 'navigate' || url.pathname.endsWith('/') || /\.(html|js|css|webmanifest)$/.test(url.pathname);
  e.respondWith(caches.open(VERSION).then(async cache => {
    const cached = await cache.match(req, { ignoreSearch: true });
    const fresh = fetch(req, page ? { cache: 'no-cache' } : undefined).then(res => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    });
    if (page) return fresh.catch(() => cached || Response.error());
    return cached || fresh.catch(() => cached);
  }));
});
