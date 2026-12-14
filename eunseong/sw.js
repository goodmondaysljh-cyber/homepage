/* ============================================================================
   은성 AI경매 스터디 — Service Worker (전용 폴더 PWA)
   경로: /homepage/eunseong/sw.js · scope: /homepage/eunseong/

   하는 일
   - 화면 이동(navigate): **네트워크 우선** — 열 때마다 서버의 최신 index.html 을 받아
     그린다(GitHub Pages 의 10분 캐시에 기대지 않도록 fetch(request, {cache:'no-cache'})).
     네트워크가 없을 때만 저장해 둔 마지막 화면을 보여 준다.
   - 첫 설치 때 잠금 화면(index.html)·매니페스트·아이콘을 저장해 오프라인에서도 화면이 뜬다.
   - 이 폴더 안의 스크립트·스타일·폰트만 Stale-While-Revalidate 로 저장한다.

   손대지 않는 것 (잠금·데이터 보존)
   - 잠금 해제는 페이지 안에서 PBKDF2-SHA256 → AES-256-GCM 으로 직접 푼다.
     이 SW 는 index.html 의 암호문(payload)을 읽지도, 고치지도 않는다 — 받은 그대로 넘긴다.
   - sessionStorage(탭 세션)·localStorage(테마)는 SW 가 접근할 수 없는 저장소라 그대로 남는다.
   - 게시판·출석부·회원 명부를 주고받는 Firebase/Firestore·인증 요청과 그 밖의 외부 API 는
     이 폴더 밖(다른 출처)이므로 아래에서 곧바로 return 되어 네트워크로 그대로 나간다.
     캐시하지 않고, 응답을 바꾸지 않는다.
   - /homepage/ 루트와 다른 하위 앱도 scope 밖이라 관여하지 않는다.
   ========================================================================== */
const VERSION = 'eunseong-v1';
const PAGES = VERSION + '-pages';
const STATIC = VERSION + '-static';
const SCOPE_PATH = '/homepage/eunseong/';

const abs = (p) => new URL(p, self.location.href).href;

/* 첫 설치 때 저장하는 앱 셸 — 실패해도 설치는 계속(allSettled). */
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
];

/* 이 목적지의 요청만 캐시한다. 그 밖(fetch·xhr 등 API)은 건드리지 않는다. */
const STATIC_DEST = new Set(['script', 'style', 'font']);

async function precacheOne(cache, item) {
  const target = abs(item);
  try {
    const res = await fetch(new Request(target, { cache: 'no-cache', credentials: 'same-origin' }));
    if (res && res.ok) await cache.put(target, res);
  } catch (_) { /* 오프라인 설치 — 다음 방문에 채워진다 */ }
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(PAGES);
    await Promise.allSettled(SHELL.map((item) => precacheOne(cache, item)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k.startsWith('eunseong-') && !k.startsWith(VERSION))
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

function offlinePage() {
  return new Response(
    '<!doctype html><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>오프라인</title>' +
    '<body style="margin:0;display:flex;min-height:100vh;align-items:center;justify-content:center;' +
    'background:#14161c;color:#f2ead8;font-family:system-ui,-apple-system,sans-serif">' +
    '<div style="text-align:center;padding:24px">' +
    '<h1 style="font-size:16px;font-weight:700;margin:0 0 8px">오프라인 상태입니다</h1>' +
    '<p style="font-size:13px;color:#a8a294;margin:0">잠금 화면을 아직 저장하지 못했습니다. 온라인에서 한 번 열어 주세요.</p>' +
    '</div>',
    { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

/* 화면 이동: 네트워크 우선 → 실패하면 저장해 둔 마지막 화면 */
async function networkFirstPage(request) {
  const url = new URL(request.url);
  const cache = await caches.open(PAGES);
  try {
    /* 매번 서버 최신본을 확인한다. 잠금 화면은 암호문이므로 그대로 복사해 둘 뿐이다. */
    const res = await fetch(request, { cache: 'no-cache' });
    if (res && res.ok) cache.put(abs('./index.html'), res.clone()).catch(() => {});
    return res;
  } catch (_) {
    const cached =
      (await cache.match(abs('./index.html'), { ignoreSearch: true })) ||
      (await cache.match(url.origin + SCOPE_PATH, { ignoreSearch: true }));
    if (cached) return cached;
    return offlinePage();
  }
}

/* Stale-While-Revalidate */
async function staleWhileRevalidate(request) {
  const cache = await caches.open(STATIC);
  const cached = await cache.match(request, { ignoreSearch: true });
  const network = fetch(request)
    .then((res) => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(request, res.clone()).catch(() => {});
      return res;
    })
    .catch(() => null);
  if (cached) return cached;
  const res = await network;
  if (res) return res;
  return new Response('', { status: 504, statusText: 'Offline' });
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  /* 이 폴더 밖(다른 출처·루트 홈페이지·다른 앱)은 전부 그대로 통과 — API 요청 포함 */
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(SCOPE_PATH)) return;

  /* 화면 이동 — 네트워크 우선 */
  if (request.mode === 'navigate') {
    event.respondWith(networkFirstPage(request));
    return;
  }

  /* 캐시 대상은 스크립트·스타일·폰트뿐. 그 밖(fetch·xhr)은 그대로 통과 */
  if (!STATIC_DEST.has(request.destination)) return;
  event.respondWith(staleWhileRevalidate(request));
});
