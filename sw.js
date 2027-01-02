/* Cosmotheca Offline Service Worker — version & precache injected by Vite build */
const CACHE_VERSION = 'cosmotheca-v10.5.0-2f36f0d4';
const CORE_PRECACHE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./apple-touch-icon.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./favicon.ico",
  "./assets/cinzel-latin-400-normal-DnUIPmzd.woff2",
  "./assets/cinzel-latin-500-normal-B-2dbOfA.woff2",
  "./assets/cinzel-latin-600-normal-Dd5YO2UX.woff2",
  "./assets/cormorant-garamond-cyrillic-400-italic-D3GtrbRZ.woff2",
  "./assets/cormorant-garamond-cyrillic-400-normal-DD2KOZkl.woff2",
  "./assets/cormorant-garamond-cyrillic-600-normal-C2atO-64.woff2",
  "./assets/cormorant-garamond-latin-400-italic-Dc_OZ8oc.woff2",
  "./assets/cormorant-garamond-latin-400-normal-B-1hWBU7.woff2",
  "./assets/cormorant-garamond-latin-500-normal-BsRWmXhO.woff2",
  "./assets/cormorant-garamond-latin-600-italic-DCuhXWyK.woff2",
  "./assets/cormorant-garamond-latin-600-normal-Co1r35X9.woff2",
  "./assets/index-563H9SiM.css",
  "./assets/index-DRoE0AvV.js",
  "./assets/inter-cyrillic-400-normal-obahsSVq.woff2",
  "./assets/inter-cyrillic-500-normal-BasfLYem.woff2",
  "./assets/inter-cyrillic-600-normal-CWCymEST.woff2",
  "./assets/inter-latin-400-normal-C38fXH4l.woff2",
  "./assets/inter-latin-500-normal-Cerq10X2.woff2",
  "./assets/inter-latin-600-normal-LgqL8muc.woff2"
];
const CACHE_PREFIX = 'cosmotheca-';
const STATIC_EXT_RE = /\.(?:js|mjs|css|woff2|webp|png|jpg|jpeg|svg|ico|json|webmanifest)$/i;

function resolveUrl(relPath) {
  return new URL(relPath, self.registration.scope).href;
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    await Promise.allSettled(
      CORE_PRECACHE.map(async (rel) => {
        const href = resolveUrl(rel);
        const req = new Request(href, { cache: 'reload' });
        const res = await fetch(req);
        if (res && res.ok) {
          await cache.put(href, res);
        }
      })
    );
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_VERSION)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (data.type === 'WARM_URLS' && Array.isArray(data.urls)) {
    event.waitUntil((async () => {
      const cache = await caches.open(CACHE_VERSION);
      await Promise.allSettled(
        data.urls.slice(0, 600).map(async (rel) => {
          const href = resolveUrl(rel);
          const u = new URL(href);
          if (u.origin !== self.location.origin) return;
          const existing = await cache.match(href);
          if (existing) return;
          const res = await fetch(href);
          if (res && res.ok) await cache.put(href, res);
        })
      );
    })());
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/__cosmotheca_hb') || url.pathname === '/__cosmotheca_hb') return;
  if (url.pathname.endsWith('/sw.js')) return;

  // Navigation requests: Stale-While-Revalidate with offline index.html fallback
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_VERSION);
      const indexHref = resolveUrl('./index.html');
      const cached = (await cache.match(req)) || (await cache.match(indexHref));

      const networkPromise = fetch(req)
        .then((res) => {
          if (res && res.ok && res.status === 200) {
            const copy = res.clone();
            cache.put(req, copy).catch(() => {});
            cache.put(indexHref, res.clone()).catch(() => {});
          }
          return res;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(networkPromise);
        return cached;
      }
      const netRes = await networkPromise;
      if (netRes) return netRes;
      return (await cache.match(resolveUrl('./'))) || Response.error();
    })());
    return;
  }

  // Same-origin static assets: Cache-First
  if (STATIC_EXT_RE.test(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_VERSION);
      const hit = await cache.match(req);
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (res && res.ok && res.status === 200) {
          cache.put(req, res.clone()).catch(() => {});
        }
        return res;
      } catch {
        return hit || Response.error();
      }
    })());
  }
});
