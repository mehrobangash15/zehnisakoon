/* ZehniSakoon service worker: makes the app work offline.
 * - On install: caches every page and asset listed in /precache.json (made at build time).
 * - Pages: network first, falls back to the cached copy when offline.
 * - Static assets (JS, CSS, fonts, images): cache first.
 * - When a new version activates, open pages are told so they can offer a reload.
 * Personal data lives in localStorage and is never put in these caches.
 */
const VERSION = '__BUILD_ID__';
const CACHE = `zs-app-${VERSION}`;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch('/precache.json', { cache: 'no-store' });
      const urls = await res.json();
      // Add in small batches so one failure does not stop the rest
      for (let i = 0; i < urls.length; i += 20) {
        // cache: 'reload' skips the browser's HTTP cache, so a new version never
        // stores an older copy of a page
        await Promise.all(urls.slice(i, i + 20).map((u) => cache.add(new Request(u, { cache: 'reload' })).catch(() => {})));
      }
    } catch (e) { /* offline during install: runtime caching still works */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith('zs-app-') && n !== CACHE).map((n) => caches.delete(n)));
    const hadOld = names.some((n) => n.startsWith('zs-app-') && n !== CACHE);
    await self.clients.claim();
    if (hadOld) {
      for (const c of await self.clients.matchAll({ type: 'window' })) c.postMessage({ type: 'zs-updated', version: VERSION });
    }
  })());
});

function isStatic(url) {
  return url.pathname.startsWith('/_next/static/') || /\.(png|svg|ico|woff2?|ttf|mp3|ogg|jpg|webp)$/.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // The version check must always reach the network (see OfflineStatus.tsx)
  if (url.pathname === '/version.json') return;

  if (isStatic(url)) {
    event.respondWith((async () => {
      const cached = await caches.match(req);
      if (cached) return cached;
      const res = await fetch(req);
      if (res.ok) (await caches.open(CACHE)).put(req, res.clone());
      return res;
    })());
    return;
  }

  // Pages and Next.js data files (.txt): network first, then cache.
  // 'no-cache' makes the browser re-check with the server every time, so an
  // old copy in the HTTP cache can never be shown as the current version.
  event.respondWith((async () => {
    try {
      const res = await fetch(req, { cache: 'no-cache' });
      if (res.ok) (await caches.open(CACHE)).put(req, res.clone());
      return res;
    } catch (e) {
      const cache = await caches.open(CACHE);
      const hit = (await cache.match(req, { ignoreSearch: true }))
        || (await cache.match(url.pathname.replace(/\/$/, '') || '/', { ignoreSearch: true }));
      if (hit) return hit;
      if (req.mode === 'navigate') {
        const home = await cache.match('/');
        if (home) return home;
      }
      return new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
    }
  })());
});
