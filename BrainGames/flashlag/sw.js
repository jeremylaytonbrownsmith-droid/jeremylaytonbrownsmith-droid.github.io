// FlashLag, the 2D offside trainer, was retired in Dec 2026. This worker replaces the old one on phones that installed it: it deletes
// FlashLag's own caches (never another app's on this site), unregisters itself and reloads open pages, so the retired notice shows
// instead of the cached 2D app.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('flashlag')) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
})()));
