/* Bonpedia PWA Service Worker
   v1670-r1: ネット接続時は常に公開中のファイルを取得し、古いHTMLを残さない */
const CACHE_NAME = "bonpedia-pwa-v1670-r1";

self.addEventListener("install", event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(key => key.startsWith("bonpedia-pwa-") && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // HTMLだけでなく、同一オリジンのJS/CSSもHTTPキャッシュを避けて取得する。
  // ネット接続がない場合に限り、既存キャッシュを予備として使う。
  event.respondWith(
    fetch(request, { cache: "no-store" }).catch(() => caches.match(request))
  );
});
