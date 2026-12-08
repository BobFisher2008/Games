// Bump VERSION on every update so phones fetch the new files.
const VERSION = "1.0";
const CACHE = "python-lab-" + VERSION;
// Python engine, libraries and fonts. Kept across app updates so they download only once.
const RUNTIME = "python-lab-runtime";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
const CDN_HOSTS = ["cdn.jsdelivr.net", "fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))));
});

self.addEventListener("message", e => { if (e.data === "skip") self.skipWaiting(); });

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("python-lab-") && k !== CACHE && k !== RUNTIME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);

  // Own files: answer from the cache, fall back to the network.
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(e.request, { ignoreSearch: true }).then(hit => {
        if (hit) return hit;
        return fetch(e.request).catch(() =>
          e.request.mode === "navigate" ? caches.match("./index.html") : Response.error()
        );
      })
    );
    return;
  }

  // Python (Pyodide), pandas, Matplotlib and fonts: save on first download, then serve offline.
  if (CDN_HOSTS.includes(url.hostname)) {
    e.respondWith(
      caches.open(RUNTIME).then(c =>
        c.match(e.request.url).then(hit => {
          if (hit) return hit;
          return fetch(e.request).then(res => {
            if (res.ok || res.type === "opaque") c.put(e.request.url, res.clone());
            return res;
          });
        })
      )
    );
  }
});
