// Réseau d'abord (données fraîches), cache en secours : le site marche hors ligne après une première visite.
const C = "proa-v3";
// pages et données de base mises de côté dès la première visite : le site s'ouvre sans réseau
const BASE = ["index.html", "elite.html", "site.css", "tokens.css", "base.css", "nav.js", "stage.js", "articles.js", "data.js", "stats.js", "photos.js", "ligues.js", "coord.js", "manifest.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(k => k.addAll(BASE)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(C).then(k => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
