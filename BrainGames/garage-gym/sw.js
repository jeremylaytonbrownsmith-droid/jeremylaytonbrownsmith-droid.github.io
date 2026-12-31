// Garage Gym offline cache. Network first so updates show up, cache as fallback.
const CACHE = 'garage-gym-v227';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './3d.html', './3d/engine.js', './3d/app.js', './ref.html', './3d/ref-engine.js', './3d/ref-app.js'];
/* v216: the trainers' models and pictures (5.6 MB). Not part of the install, so the install stays small and sure. The app page asks for them
   once it has opened ('warm'); they are fetched one by one and each is kept as it arrives. A phone that opened the app once then opens a trainer
   it never opened before with no network. */
const LATER = ['./3d/human_m.glb', './3d/human_f.glb', './3d/skinmask.png', './3d/skinmask2.png', './3d/grass_detail.jpg', './3d/pro/brow.glb', './3d/pro/brow.webp', './3d/pro/fabric.webp', './3d/pro/hair_afro01.glb', './3d/pro/hair_afro01.webp', './3d/pro/hair_short01.glb', './3d/pro/hair_short01.webp', './3d/pro/hair_short02.glb', './3d/pro/hair_short02.webp', './3d/pro/hair_short04.glb', './3d/pro/hair_short04.webp', './3d/pro/lash.glb', './3d/pro/lash.webp', './3d/pro/skin_dark.webp', './3d/pro/skin_light.webp'];
let warming = null;
const warm = () => warming || (warming = caches.open(CACHE).then(async c => { for (const f of LATER){ try { if (!(await c.match(f))){ const r = await fetch(f); if (r.ok) await c.put(f, r); } } catch (e){} } }).then(() => { warming = null; }, () => { warming = null; }));
self.addEventListener('message', e => { if (e.data === 'warm') e.waitUntil(warm()); });
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const fresh = e.request.mode === 'navigate' || /\.(html|js|json)$|\/$/.test(new URL(e.request.url).pathname);   // pages always come straight from the server
  e.respondWith(fetch(e.request, fresh ? { cache: 'no-store' } : {}).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match(e.request, { ignoreSearch: true })).then(r => r || caches.match('./index.html'))));   /* v216: a page or file kept under its plain name answers a request that carries a query (3d.html?app=1) */
});
