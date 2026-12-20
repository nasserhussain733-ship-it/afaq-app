const CACHE_NAME = "afaq-pwa-v56";
const PRECACHE_URLS = [
  "/",
  "/manifest.json",
  "/firebase-applet-config.json",
  "/icon-192.png",
  "/icon-512.png",
  "/icon-maskable-512.png",
  "/apple-touch-icon.png",
  "/icon.svg",
  "/stories-a1.js",
  "/stories-a2.js",
  "/stories-b1.js",
  "/stories-b2.js",
  "/words-a1.js",
  "/words-a2.js",
  "/words-b1.js",
  "/words-b2.js",
  "/grammar.js"
];

const SWR_RE = /^\/(?:(?:stories|words)-[ab][12]\.js|grammar\.js|manifest\.json|firebase-applet-config\.json)$/;
const ASSET_RE = /^\/(?:assets\/|icon-192\.png$|icon-512\.png$|icon-maskable-512\.png$|apple-touch-icon\.png$|icon\.svg$)/;

function isCacheable(res) {
  return !!res && res.status === 200 && (res.type === "basic" || res.type === "cors");
}

function fetchWithTimeout(req, ms) {
  if (typeof AbortController === "undefined") return fetch(req);
  const ctrl = new AbortController();
  const tm = setTimeout(() => ctrl.abort(), ms);
  return fetch(req, { signal: ctrl.signal }).finally(() => clearTimeout(tm));
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        PRECACHE_URLS.map((u) =>
          cache.add(new Request(u, { cache: "reload" })).catch(() => {})
        )
      )
    )
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/__/")) return;

  // 1. Static icons & hashed bundle assets: Cache-First
  if (ASSET_RE.test(url.pathname)) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (isCacheable(res)) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  // 2. Curriculum packs & manifest/config: Stale-While-Revalidate (0ms local load)
  if (SWR_RE.test(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req, { ignoreSearch: true }).then((cached) => {
          const netPromise = fetch(req)
            .then((res) => {
              if (isCacheable(res)) cache.put(req, res.clone()).catch(() => {});
              return res;
            })
            .catch(() => null);
          if (cached) {
            event.waitUntil(netPromise);
            return cached;
          }
          return netPromise.then(
            (res) => res || new Response("", { status: 504, statusText: "Offline" })
          );
        })
      )
    );
    return;
  }

  // 3. App shell navigation & other same-origin GETs: Network-First with timeout fallback
  event.respondWith(
    fetchWithTimeout(req, req.mode === "navigate" ? 5000 : 8000)
      .then((res) => {
        if (isCacheable(res)) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          if (req.mode === "navigate") return caches.match("/");
          return new Response("", { status: 504, statusText: "Offline" });
        })
      )
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow("/");
    })
  );
});
