/* ============================================================================
   강의 녹음기 · 보이스 노트 — Service Worker (전용 폴더 PWA)
   경로: /homepage/lecture-recorder/sw.js · scope: /homepage/lecture-recorder/

   하는 일
   - 화면 이동(navigate): **네트워크 우선** → 성공하면 최신 화면을 저장, 실패(오프라인)하면
     저장해 둔 마지막 화면을 보여 준다. (열 때마다 서버 최신본)
   - 첫 설치 때 화면·매니페스트·아이콘과 화면 라이브러리(React·Babel·Tailwind·PDF.js·폰트)를
     미리 저장해 오프라인에서도 화면이 뜨게 한다.
   - 같은 출처 정적 자산·CDN 스크립트/스타일/폰트: Stale-While-Revalidate.

   손대지 않는 것 (녹음·노트 보존)
   - 녹음·노트는 이 브라우저의 IndexedDB(SmartVoiceNoteDB_v1)·localStorage(svn_*)에만 있다.
     SW는 그 저장소를 읽지도 쓰지도 않는다.
   - Gemini(generativelanguage.googleapis.com) 등 API 요청은 그대로 네트워크로 통과시킨다.
   - 마이크(getUserMedia)는 SW와 무관하다.
   ========================================================================== */
const VERSION = 'lecture-v1';
const PAGES = VERSION + '-pages';
const STATIC = VERSION + '-static';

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
  /* 화면 라이브러리 — 오프라인에서도 녹음 화면이 뜬다 */
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/react@18/umd/react.production.min.js',
  'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js',
  'https://unpkg.com/@babel/standalone/babel.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+KR:wght@400;500;600;700&display=swap',
];

/* 스크립트·스타일·폰트를 주는 CDN */
const CDN_HOSTS = [
  'unpkg.com',
  'cdn.jsdelivr.net',
  'cdnjs.cloudflare.com',
  'cdn.tailwindcss.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
];

/* 이 목적지의 요청만 캐시한다. 그 밖(fetch·xhr 등 API)은 건드리지 않는다. */
const STATIC_DEST = new Set(['script', 'style', 'font']);

const matches = (host, list) => list.some((h) => host === h || host.endsWith('.' + h));

async function precacheOne(cache, item) {
  const target = item.startsWith('http') ? item : abs(item);
  const crossOrigin = item.startsWith('http');
  for (const mode of crossOrigin ? ['cors', 'no-cors'] : ['same-origin']) {
    try {
      const res = await fetch(new Request(target, { mode, credentials: 'same-origin' }));
      if (res && (res.ok || res.type === 'opaque')) {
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
        .filter((k) => k.startsWith('lecture-') && !k.startsWith(VERSION))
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
    'background:#FFFFFF;color:#37352F;font-family:system-ui,-apple-system,sans-serif">' +
    '<div style="text-align:center;padding:24px">' +
    '<h1 style="font-size:16px;font-weight:600;margin:0 0 8px">오프라인 상태입니다</h1>' +
    '<p style="font-size:13px;color:#787774;margin:0">녹음 화면을 아직 저장하지 못했습니다. 온라인에서 한 번 열어 주세요.</p>' +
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
    const res = await fetch(request, { cache: 'no-cache' });
    if (res && res.ok) {
      const target = url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')
        ? abs('./index.html')
        : key;
      cache.put(target, res.clone()).catch(() => {});
    }
    return res;
  } catch (_) {
    const cached =
      (await cache.match(request, { ignoreSearch: true })) ||
      (await cache.match(key, { ignoreSearch: true })) ||
      (await cache.match(abs('./index.html'), { ignoreSearch: true }));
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

  /* 화면 이동 — 이 폴더 안의 화면만 */
  if (request.mode === 'navigate') {
    if (url.origin !== self.location.origin) return;
    if (!url.pathname.startsWith('/homepage/lecture-recorder/')) return;
    event.respondWith(networkFirstPage(request));
    return;
  }

  /* 캐시 대상은 스크립트·스타일·폰트뿐. API·오디오(fetch·xhr)는 그대로 통과 */
  if (!STATIC_DEST.has(request.destination)) return;

  if (url.origin === self.location.origin) {
    if (!url.pathname.startsWith('/homepage/lecture-recorder/')) return;
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  if (matches(url.hostname, CDN_HOSTS)) {
    event.respondWith(staleWhileRevalidate(request));
  }
});
