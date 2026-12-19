/* 정리용 서비스 워커: 옛 캐시를 모두 지우고 스스로 등록을 해제합니다.
   한 번 반영된 뒤에는 이 파일을 지워도 됩니다. */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.navigate(c.url));
  })());
});

/* 캐시를 쓰지 않고 항상 네트워크에서 가져옵니다 */
self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
