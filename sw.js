const CACHE = 'stockvsm-v4';      // cambiá este número al actualizar data.js
const RT = 'stockvsm-rt';         // modelo de reconocimiento (se descarga una vez y queda guardado)
const FILES = ['./', './index.html', './data.js', './xlsx.js', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './icons/logo-vsm.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE && n !== RT).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === location.origin) {
    e.respondWith(caches.match(req).then(r => r || fetch(req)));
  } else if (/(^|\.)jsdelivr\.net$|(^|\.)googleapis\.com$/.test(u.hostname)) {
    e.respondWith(caches.open(RT).then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      const r = await fetch(req);
      if (r.ok || r.type === 'opaque') c.put(req, r.clone());
      return r;
    }));
  }
});
