# RideOn Korea — 정적 CSS / PWA 관리

`index.html` 한 파일로도(구글 드라이브 사본처럼) 동작해야 해서, Tailwind 빌드 결과 CSS를
`index.html`의 `<style id="tw-static">` 안에 **인라인**해 두었다. CDN(`cdn.tailwindcss.com`)은 쓰지 않는다.

## Tailwind 클래스를 추가·수정했을 때

```bash
# 1) Tailwind v3 standalone CLI (node 불필요) 준비
curl -sL -o /tmp/tw \
  https://github.com/tailwindlabs/tailwindcss/releases/download/v3.4.17/tailwindcss-linux-x64
chmod +x /tmp/tw

# 2) 빌드 (rideon/build 에서)
cd rideon/build
/tmp/tw -c tailwind.config.js -i input.css -o /tmp/rideon.css --minify

# 3) index.html 의 <style id="tw-static"> 안을 /tmp/rideon.css 내용으로 교체
python3 - <<'PY'
import re, pathlib
css = pathlib.Path('/tmp/rideon.css').read_text()
p = pathlib.Path('../index.html'); html = p.read_text()
m = re.search(r'<style id="tw-static">[\s\S]*?</style>', html)
p.write_text(html[:m.start()] + '<style id="tw-static">' + css + '</style>' + html[m.end():])
PY
```

빌드 후에는 `grep -c "class=" index.html` 수준이 아니라, 실제 브라우저에서 화면을 확인한다.
(클래스를 잊고 빌드하면 그 클래스만 조용히 적용되지 않는다.)

## PWA 구성

| 파일 | 역할 |
| --- | --- |
| `manifest.webmanifest` | 앱 이름·아이콘·`start_url: ./`·`display: standalone` |
| `sw.js` | 앱 셸 pre-cache, 화면 이동 네트워크 우선→캐시 폴백, 스크립트·스타일·폰트 SWR, API·지도 타일은 네트워크 전용 |
| `icons/` | 192/512/maskable 512/apple-touch 180 PNG |
| `index.html` | `<link rel=manifest>`, 테마 메타, `<div id="offline-banner">`, 하단 SW 등록 스크립트 |

- 경로는 모두 상대경로(`./sw.js`, `./manifest.webmanifest`)라 GitHub Pages 하위 경로(`/homepage/rideon/`)에서 그대로 동작한다.
- `sw.js`의 `VERSION`을 올리면 `activate`에서 구 캐시를 자동 삭제한다. 캐시 전략을 바꿀 때 반드시 버전을 올린다.
