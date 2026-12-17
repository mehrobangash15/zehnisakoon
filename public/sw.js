/* ZehniSakoon service worker: makes the app work offline.
 * - On install: caches every page and asset in PRECACHE (written in at build time).
 * - Pages: network first, falls back to the cached copy when offline.
 * - Static assets (JS, CSS, fonts, images): cache first.
 * - When a new version activates, open pages are told so they can offer a reload.
 * Personal data lives in localStorage and is never put in these caches.
 */
const VERSION = '__BUILD_ID__';
const CACHE = `zs-app-${VERSION}`;
// Every page and file to keep for offline use; filled in at build time by scripts/gen-precache.mjs
const PRECACHE = '__PRECACHE_LIST__';

// Keep a copy of a URL; for pages and stylesheets, also return the Next.js
// files they use. The host can name those files differently from the local
// build (Vercel serves them under /_next/static/immutable/), so they are read
// from the deployed pages themselves instead of from the build list.
async function keep(cache, url) {
  try {
    const res = await fetch(new Request(url, { cache: 'reload' }));
    if (!res.ok) return [];
    await cache.put(url, res.clone());
    const type = res.headers.get('content-type') || '';
    if (!type.includes('text/html') && !type.includes('text/css')) return [];
    const text = await res.text();
    const found = (text.match(/\/_next\/static\/[^"'\s)\\]+/g) || []).map((u) => u.replace(/[,;]+$/, ''));
    if (type.includes('text/css')) {
      // Fonts are linked relative to the stylesheet, e.g. url(../media/x.woff2)
      for (const m of text.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
        if (!m[1].startsWith('data:')) found.push(new URL(m[1], self.location.origin + url).pathname);
      }
    }
    return found;
  } catch (e) {
    return []; // offline or not found: runtime caching still works
  }
}

async function addAll(cache, urls, seen) {
  // Small batches so one failure does not stop the rest
  let next = [];
  for (let i = 0; i < urls.length; i += 20) {
    const batch = urls.slice(i, i + 20).filter((u) => !seen.has(u));
    batch.forEach((u) => seen.add(u));
    (await Promise.all(batch.map((u) => keep(cache, u)))).forEach((l) => { next = next.concat(l); });
  }
  return [...new Set(next)].filter((u) => !seen.has(u));
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    try {
      const list = Array.isArray(PRECACHE) ? PRECACHE : await (await fetch('/precache.json', { cache: 'no-store' })).json();
      const seen = new Set();
      // 1. pages and public files; 2. the scripts and styles they use; 3. fonts in the styles
      let todo = list.filter((u) => !u.startsWith('/_next/'));
      for (let round = 0; round < 3 && todo.length; round++) todo = await addAll(cache, todo, seen);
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
