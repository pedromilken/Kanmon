/* Kanmon - service worker (gerado por build.py; não edite à mão).
   Guarda a ferramenta no aparelho para abrir sem internet. A página principal é buscada na rede primeiro,
   para que uma versão nova chegue assim que houver conexão; sem rede, vale a cópia guardada.
   Fontes e demais arquivos: cópia guardada primeiro, atualizada em segundo plano. Envios (POST) nunca passam por aqui. */
const CACHE = "kanmon-4a06d68eb6", SHELL = ["./", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("kanmon-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url), same = u.origin === location.origin, font = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!same && !font) return;
  if (r.mode === "navigate") { e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put("./", cp)); return res; }).catch(() => caches.match("./", { ignoreSearch: true }))); return; }
  e.respondWith(caches.match(r).then(hit => { const net = fetch(r).then(res => { if (res && (res.ok || res.type === "opaque")) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; }).catch(() => hit); return hit || net; }));
});
