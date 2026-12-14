/* ============================================================================
   RideOn Korea PRO — Service Worker (오프라인 PWA)
   GitHub Pages 하위 경로(/homepage/rideon/)에서도 동작하도록 모든 경로는 상대경로.
   - 앱 셸(index.html · manifest · 아이콘 · Leaflet · Pretendard) pre-cache
   - 화면 이동(navigate): 네트워크 우선 → 실패 시 캐시된 앱 셸
   - 같은 출처 정적 자산 / CDN 정적 자산: Stale-While-Revalidate
   - 지도 타일: 네트워크 우선 + 캐시 폴백(한 번 본 지역은 오프라인에서도 표시)
   - 날씨·공공데이터·Worker API: 네트워크 전용(실패해도 앱 셸·IndexedDB 기록은 그대로)
   ========================================================================== */
const VERSION = 'rideon-v3-2';
const STATIC_CACHE = VERSION + '-static';
const RUNTIME_CACHE = VERSION + '-runtime';
const TILE_CACHE = VERSION + '-tiles';

const abs = (p) => new URL(p, self.location.href).href;

/* 앱 셸: 없으면 앱이 뜨지 않는 것들. 실패해도 설치는 계속 진행(allSettled). */
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  /* 라이브러리 CDN — 오프라인에서도 지도 화면·글꼴이 깨지지 않게 함께 보관 */
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css',
];

/* 지도 타일 — 한 번 본 타일은 캐시해 오프라인 지도를 돕는다 */
const TILE_HOSTS = [
  'mts.kakaocdn.net',
  'basemaps.cartocdn.com',
  'tile.openstreetmap.org',
  'tiles.openfreemap.org',
];

/* 스크립트·스타일·폰트·이미지를 주는 CDN — 한 번 받으면 캐시해 오프라인에서도 앱이 뜬다 */
const CDN_HOSTS = [
  'unpkg.com',
  'cdn.jsdelivr.net',
  'fonts.gstatic.com',
  't1.kakaocdn.net',
  'dapi.kakao.com',
];

/* 이 목적지의 요청만 캐시한다. 그 밖(fetch·xhr 등 API)은 건드리지 않는다. */
const STATIC_DEST = new Set(['script', 'style', 'font', 'image']);

const matches = (host, list) => list.some((h) => host === h || host.endsWith('.' + h));

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(STATIC_CACHE);
    await Promise.allSettled(
      SHELL.map(async (item) => {
        const target = item.startsWith('http') ? item : abs(item);
        try {
          const res = await fetch(new Request(target, { cache: 'reload', mode: item.startsWith('http') ? 'cors' : 'same-origin' }));
          if (res && (res.ok || res.type === 'opaque')) await cache.put(target, res);
        } catch (_) { /* 개별 실패는 무시 — 나머지 셸로 앱은 뜬다 */ }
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
        .filter((k) => k.startsWith('rideon-') && !k.startsWith(VERSION))
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

/* 오래된 항목 정리 */
async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length <= max) return;
  for (const key of keys.slice(0, keys.length - max)) await cache.delete(key);
}

/* 네트워크 우선 + 캐시 폴백 (화면 이동) */
async function networkFirstShell(request) {
  const cache = await caches.open(STATIC_CACHE);
  try {
    const res = await fetch(request);
    if (res && res.ok) cache.put(abs('./index.html'), res.clone());
    return res;
  } catch (_) {
    const cached = (await cache.match(request, { ignoreSearch: true })) || (await cache.match(abs('./index.html')));
    if (cached) return cached;
    return new Response(
      '<!doctype html><meta charset="utf-8"><title>RideOn Korea</title><body style="background:#030508;color:#F8FAFC;font-family:system-ui;padding:24px">' +
      '<h1 style="font-size:16px">오프라인 상태입니다</h1><p style="font-size:13px;color:#94A3B8">앱 셸을 아직 저장하지 못했습니다. 온라인에서 한 번 열어 주세요.</p>',
      { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }
}

/* Stale-While-Revalidate */
async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((res) => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(request, res.clone());
      return res;
    })
    .catch(() => null);
  if (cached) return cached;
  const res = await network;
  if (res) return res;
  return new Response('', { status: 504, statusText: 'Offline' });
}

/* 지도 타일: 네트워크 우선, 실패 시 캐시(오프라인에서도 본 지역 표시) */
async function tileFirst(request) {
  const cache = await caches.open(TILE_CACHE);
  try {
    const res = await fetch(request);
    if (res && (res.ok || res.type === 'opaque')) {
      cache.put(request, res.clone());
      trim(TILE_CACHE, 260).catch(() => {});
    }
    return res;
  } catch (_) {
    const cached = await cache.match(request);
    if (cached) return cached;
    return new Response('', { status: 504, statusText: 'Offline' });
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  /* 화면 이동 */
  if (request.mode === 'navigate') {
    event.respondWith(networkFirstShell(request));
    return;
  }

  /* 캐시 대상은 스크립트·스타일·폰트·이미지뿐. API(xhr/fetch)는 그대로 네트워크로 보낸다 —
     오프라인이면 자연히 실패하고 앱이 기존 상태로 계속 동작한다. */
  if (!STATIC_DEST.has(request.destination)) return;

  /* 지도 타일 (이미지) */
  if (request.destination === 'image' && matches(url.hostname, TILE_HOSTS)) {
    event.respondWith(tileFirst(request));
    return;
  }

  /* 같은 출처 정적 자산 */
  if (url.origin === self.location.origin) {
    event.respondWith(staleWhileRevalidate(request, STATIC_CACHE));
    return;
  }

  /* CDN 정적 자산 (Leaflet·Pretendard·카카오맵 SDK 등) */
  if (matches(url.hostname, CDN_HOSTS)) {
    event.respondWith(staleWhileRevalidate(request, RUNTIME_CACHE));
    return;
  }

  /* 그 밖의 외부 요청은 그대로 네트워크로 */
});
