/* ============================================================================
   GoodMondays 홈페이지 공용 Service Worker — /homepage/ 최상위 HTML 페이지용
   (통합 개인 홈페이지 index.html 부터 시작, 회비·영수증 정산기 dues.html 도 같은 규칙)

   하는 일
   - 화면 이동(navigate): **네트워크 우선** → 성공하면 그 화면을 저장, 실패(오프라인)하면
     저장해 둔 마지막 화면을 그대로 보여 준다. 그래서 열 때마다 서버 최신 화면을 받는다.
   - 첫 설치 때 홈페이지 허브 화면·매니페스트·아이콘과 정산기 화면, 화면 라이브러리
     (React·Babel·Tailwind 등)를 미리 저장해, 비행기모드에서도 화면이 뜨게 한다.
   - 같은 출처 정적 자산·CDN 스크립트/스타일/폰트: Stale-While-Revalidate(먼저 저장본, 뒤에서 갱신).

   손대지 않는 것 (저장 데이터 보존)
   - Firestore(firestore.googleapis.com)·Gemini(generativelanguage)·인증 등 **API 요청은
     전부 그대로 네트워크로 통과**시킨다. 캐시하지 않고 가로채지도 않는다.
   - /homepage/rideon/ · /homepage/lecture-recorder/ · /homepage/eunseong/ · /homepage/card-studio/
     처럼 자기 서비스 워커가 있는 하위 폴더 앱은 이 SW가 관여하지 않는다.
   - localStorage·IndexedDB·Firestore 문서는 SW와 무관하므로 그대로 남는다.
   ========================================================================== */
const VERSION = 'gm-root-v3';
const PAGES = VERSION + '-pages';
const STATIC = VERSION + '-static';

const abs = (p) => new URL(p, self.location.href).href;

/* 첫 설치 때 저장하는 앱 셸 — 실패해도 설치는 계속(allSettled). */
const SHELL = [
  /* 통합 홈페이지 허브(루트 PWA) — 주소창의 /homepage/ 그 화면 */
  './',
  './manifest.webmanifest',
  './icons/hub-192.png',
  './icons/hub-512.png',
  './icons/hub-maskable-512.png',
  './icons/hub-apple-touch-icon.png',
  './dues.html',
  './dues.webmanifest',
  './icons/dues-192.png',
  './icons/dues-512.png',
  './icons/dues-maskable-512.png',
  './icons/dues-apple-touch-icon.png',
  /* 화면 라이브러리 — 한 번 받아 두면 오프라인에서도 정산기 화면이 뜬다 */
  'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css',
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/react@18/umd/react.production.min.js',
  'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js',
  'https://unpkg.com/@babel/standalone/babel.min.js',
  'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js',
];

/* 하위 폴더 앱 — 각자의 sw.js 가 담당한다 */
const SUBAPPS = [
  '/homepage/rideon/',
  '/homepage/lecture-recorder/',
  '/homepage/eunseong/',
  '/homepage/card-studio/',
];

/* 이 SW가 맡는 화면: /homepage/ 와 /homepage/xxx.html (루트 HTML만) */
const ROOT_HTML = /^\/homepage\/(?:[^/]*\.html)?$/;

/* 스크립트·스타일·폰트를 주는 CDN */
const CDN_HOSTS = [
  'unpkg.com',
  'cdn.jsdelivr.net',
  'cdnjs.cloudflare.com',
  'cdn.sheetjs.com',
  'cdn.tailwindcss.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
];

/* 이 목적지의 요청만 캐시한다. 그 밖(fetch·xhr 등 API)은 건드리지 않는다. */
const STATIC_DEST = new Set(['script', 'style', 'font']);

const matches = (host, list) => list.some((h) => host === h || host.endsWith('.' + h));
const isSubApp = (path) => SUBAPPS.some((p) => path.startsWith(p));

async function precacheOne(cache, item) {
  const target = item.startsWith('http') ? item : abs(item);
  const crossOrigin = item.startsWith('http');
  for (const mode of crossOrigin ? ['cors', 'no-cors'] : ['same-origin']) {
    try {
      const res = await fetch(new Request(target, { mode, credentials: 'same-origin' }));
      if (res && (res.ok || res.type === 'opaque') && !res.redirected) {
        await cache.put(target, res);
        return;
      }
    } catch (_) { /* 다음 방식 시도 */ }
  }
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
        .filter((k) => k.startsWith('gm-root-') && !k.startsWith(VERSION))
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
    'background:#F8F9FA;color:#111827;font-family:system-ui,-apple-system,sans-serif">' +
    '<div style="text-align:center;padding:24px">' +
    '<h1 style="font-size:16px;font-weight:600;margin:0 0 8px">오프라인 상태입니다</h1>' +
    '<p style="font-size:13px;color:#6B7280;margin:0">화면을 아직 저장하지 못했습니다. 온라인에서 한 번 열어 주세요.</p>' +
    '</div>',
    { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

/* 화면 이동: 네트워크 우선 → 실패하면 저장해 둔 마지막 화면 */
async function networkFirstPage(request) {
  const url = new URL(request.url);
  const key = abs(url.pathname);
  const cache = await caches.open(PAGES);
  try {
    /* 매번 서버에 최신본을 확인한다(GitHub Pages 의 10분 캐시에 기대지 않는다) */
    const res = await fetch(request, { cache: 'no-cache' });
    /* 301 리디렉트 응답은 화면 이동에 쓸 수 없어 캐시하지 않는다(Firebase Hosting 의 /index.html → /). */
    if (res && res.ok && !res.redirected) {
      cache.put(key, res.clone()).catch(() => {});
    }
    return res;
  } catch (_) {
    const cached =
      (await cache.match(request, { ignoreSearch: true })) ||
      (await cache.match(key, { ignoreSearch: true }));
    if (cached) return cached;
    return offlinePage();
  }
}

/* Stale-While-Revalidate */
async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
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

  /* 화면 이동 — 이 SW가 맡는 루트 HTML만. 하위 폴더 앱·외부 사이트는 그대로 통과 */
  if (request.mode === 'navigate') {
    if (url.origin !== self.location.origin) return;
    if (!ROOT_HTML.test(url.pathname)) return;
    event.respondWith(networkFirstPage(request));
    return;
  }

  /* 캐시 대상은 스크립트·스타일·폰트뿐. API(fetch·xhr)는 그대로 네트워크로 보낸다. */
  if (!STATIC_DEST.has(request.destination)) return;

  /* 같은 출처 정적 자산 (하위 폴더 앱은 제외) */
  if (url.origin === self.location.origin) {
    if (!url.pathname.startsWith('/homepage/') || isSubApp(url.pathname)) return;
    event.respondWith(staleWhileRevalidate(request, STATIC));
    return;
  }

  /* CDN 정적 자산 */
  if (matches(url.hostname, CDN_HOSTS)) {
    event.respondWith(staleWhileRevalidate(request, STATIC));
  }
});
