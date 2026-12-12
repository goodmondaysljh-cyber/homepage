// CardCraft Studio 서비스 워커 — 자동 동기화 전환(2026-12-12)으로 단일 파일 배포가 되면서
// 이 SW 는 더 이상 페이지를 캐시하지 않는다. 예전에 설치된 기기가 옛 index.html(캠시)을
// 계속 보지 않도록, 캐시를 모두 지우고 스스로 등록을 해제한 뒤 페이지를 다시 연다.
self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
    try {
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach((c) => { try { c.navigate(c.url); } catch (e) {} });
    } catch (e) {}
  })());
});

// 네트워크 우선(캐시에 기대지 않는다)
self.addEventListener('fetch', () => {});
