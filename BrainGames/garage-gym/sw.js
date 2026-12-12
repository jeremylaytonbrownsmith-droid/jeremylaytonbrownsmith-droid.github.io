// Garage Gym offline cache. Network first so updates show up, cache as fallback.
const CACHE = 'garage-gym-v146';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './3d.html', './3d/engine.js', './3d/app.js', './ref.html', './3d/ref-engine.js', './3d/ref-app.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const fresh = e.request.mode === 'navigate' || /\.(html|js|json)$|\/$/.test(new URL(e.request.url).pathname);   // pages always come straight from the server
  e.respondWith(fetch(e.request, fresh ? { cache: 'no-store' } : {}).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
