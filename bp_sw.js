/* Bonpedia PWA Service Worker */
const CACHE_NAME = "bonpedia-pwa-v1660";
self.addEventListener("install", event => { event.waitUntil(self.skipWaiting()); });
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("bonpedia-pwa-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  const fetchOptions = request.mode === "navigate" ? { cache: "no-store" } : undefined;
  event.respondWith(fetch(request, fetchOptions).catch(() => caches.match(request)));
});
