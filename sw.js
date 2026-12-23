const CACHE = "notion-1.0.86";
const NOTES = "Multi-sites corrigé : quatre panneaux répartis dans deux colonnes indépendantes de largeurs égales, sans trou vertical, avec les raccourcis et filtres de site conservés.";
const ASSETS = ["./", "./index.html", "./css/style.css", "./js/app.js", "./js/pilotage.js", "./sw.js", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png"];
const CDN = /(^|\.)(cdn\.jsdelivr\.net|unpkg\.com|tessdata\.projectnaptha\.com)$/;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(ASSETS.map(a => c.add(new Request(a, { cache: "reload" }))))));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});

self.addEventListener("message", e => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.origin !== self.location.origin && !CDN.test(u.hostname)) return;
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request)
        .then(r => { caches.open(CACHE).then(c => c.put(e.request, r.clone())); return r; })
        .catch(() => caches.match(e.request).then(m => m || caches.match("./index.html")))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(m => {
      if (m) return m;
      return fetch(e.request)
        .then(r => { if (r.ok || r.type === "opaque") caches.open(CACHE).then(c => c.put(e.request, r.clone())); return r; })
        .catch(() => new Response("Ressource indisponible hors connexion", {
          status: 503,
          statusText: "Service Unavailable",
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        }));
    })
  );
});
