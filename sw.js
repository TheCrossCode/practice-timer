// Opens the newest version when online. If the network is missing or takes longer
// than WAIT, opens the cached copy instead, so the app always works offline.
const CACHE = 'practice-timer-v2';
const WAIT = 1500;
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Other GitHub Pages sites on the same account share this storage: only clear our own.
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys
      .filter(k => k.startsWith('practice-timer-') && k !== CACHE)
      .map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const key = request.mode === 'navigate' ? self.registration.scope : request.url;
  const fresh = fetch(request.url, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith((async () => {
    const hit = await (await caches.open(CACHE)).match(key);
    if (!hit) return fresh;
    if (request.mode !== 'navigate') return hit;
    const slow = new Promise(resolve => setTimeout(resolve, WAIT, hit));
    return Promise.race([fresh.then(res => res.ok ? res : hit, () => hit), slow]);
  })());
});
