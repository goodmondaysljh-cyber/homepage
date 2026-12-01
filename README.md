# GoodMondays · 개인 홈페이지 (v3.1 — 탭형 대시보드 · 밝은 테마 · 비번 비서실 · AI 팀 비서실)

소개 · 인스타 채널 허브 · 포항 단기임대 안내 · 프로젝트/노트 아카이브에 **피클이 LIVE 오피스 대시보드**와
**비밀번호로 잠긴 비서실(사적 영역)**을 더한 정적 사이트입니다.
구글 드라이브에 올리는 배포본은 이미지·CSS·JS를 모두 인라인한 단일 `index.html` 한 파일입니다.

## v3 개편 (2026-11-30)

- 긴 세로 나열(공개 7,415px / 모바일 11,066px)을 **상단 컴팩트 히어로 + 탭형 대시보드**로 바꿨습니다.
  탭: `한눈에 보기` · `LIVE` · `인스타 채널` · `스테이 · 프로젝트` · `아카이브` · `🔒 비서실`.
- 배경을 화이트/슬레이트(`#ffffff`·`#f7fafc`)로 밝히고, 비서실도 민트 틴트의 라이트 카드로 통일했습니다.
- 탭은 해시(`#live`, `#office` …)와 연결되어 링크로 바로 열립니다. 잠금 해제는 비서실 탭 안에서만 동작합니다.

## v3.1 — AI 팀 비서실 (2026-12-01)

- 비서실(잠금 해제 후)의 'AI 비서 바로가기'를 **'AI 팀 비서실 (피클이 × 부이 × 키링)'** 보드로 올렸습니다.
  상단에 3D 클레이 일러스트(`assets/ai-team-office.png`), 아래에 세 비서 카드(데스크톱 3열 · 모바일 1열).
- 피클이(ㅍ)는 가동 중 상태와 담당(인스타 3채널 · 단기임대 · 시트/메일 자동화), 부이(`vooy.com/ko`)·키링(`agentic.shopport.ai/keyring/landing`)은 새 탭으로 열립니다.
- 비밀번호 잠금(AES-256-GCM · PBKDF2-SHA256)과 오늘 챙길 일 · 단기임대 · 일정 데이터 구조는 그대로입니다.

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 페이지 본문(모든 섹션, 로컬 개발용 — `styles.css`·`app.js`·`assets/` 참조) |
| `styles.css` | 디자인 토큰·레이아웃·반응형·다크모드·LIVE 보드·비서실 |
| `app.js` | 테마, 모바일 메뉴, 스크롤 리빌, 글 목록, 이메일 복사, **비서실 복호화(AES-GCM)** |
| `data/pickle-office-private.json` | 비서실에 넣을 사적 데이터(평문 원본, 빌드 때만 사용) |
| `build_single.py` | 단일 파일 빌드 + 비밀번호 암호화 스크립트 |
| `assets/` | `pickle-office-logo.(png|jpg)` 히어로 일러스트, `pickle-office-icon`, `pickle-office-badge`(원형 로고/파비콘), `ai-team-office.png`(AI 팀 비서실 일러스트) |

## 단일 파일 빌드 (구글 드라이브 배포본)

```bash
python3 personal-homepage/build_single.py --password '<비밀번호>'
# → tmp/drive_homepage/index.html (약 925KB, 이미지 base64 인라인 포함)
```

- 비서실 데이터는 **PBKDF2-SHA256(310,000회) → AES-256-GCM**으로 암호화해 `salt`/`iv`/`ciphertext`만 HTML에 들어갑니다.
- 빌드 스크립트가 끝나면 평문 누출(이름·비밀번호 문자열·외부 참조)을 자체 점검하고 실패 시 0이 아닌 코드로 끝납니다.
- 비서실 비밀번호는 이 문서나 저장소에 적지 않습니다(정호 님이 직접 보관). 2026-12-01에 새 비밀번호로 교체했습니다.
- 비밀번호를 바꾸려면 `--password <새 비밀번호>`로 다시 빌드해 드라이브 `index.html`(`14KY-y0hh_TtPDxN5CXBwx81ih-1VeUaP`)을 덮어쓰면 됩니다.

## 비서실에 넣는 내용의 범위

- 넣는 것: 오늘 챙길 일 체크리스트, 단기임대 운영 요약(이름·금액·일정 수준), 다가오는 일정·메모.
- 넣지 않는 것: 계정 비밀번호, 도어락 PIN, 카드·계좌 번호, 게스트 연락처·상세주소.
- 비밀번호는 오프라인 대입 공격을 받을 수 있으니 다른 곳에서 쓰는 비밀번호를 재사용하지 않고, 비밀 값은 넣지 않고 운영 요약만 담았습니다.

## 로컬에서 보기

```bash
cd personal-homepage
python3 -m http.server 8765
# 브라우저에서 http://localhost:8765 — 비서실은 file:// 로 열어도 복호화됩니다(보안 컨텍스트)
```

## 글(아티클) 추가하는 법

`app.js`의 `posts` 배열에 항목을 하나 더하면 카드가 자동으로 붙습니다.
`url`을 넣으면 카드가 링크로 바뀌고, 비워 두면 "준비 중" 카드로 남습니다.

```js
{
  cat: 'automation',            // automation | auction | content | stay
  catLabel: '제조·자동화',       // 카드에 보이는 카테고리 이름
  title: '글 제목',
  excerpt: '두 줄 요약',
  state: '발행됨',               // 준비 중 | 집필 중 | 발행됨 …
  length: '8분',
  date: '2026.12.01',
  url: 'posts/example.html'      // 없으면 링크 없는 카드
}
```

새 카테고리를 만들려면 `index.html`의 `.filter-bar`에 `data-filter` 버튼을 같은 키로 하나 추가합니다.

## 배포 (GitHub Pages)

1. 새 저장소를 만듭니다(예: `goodmondaysljh-cyber/homepage`). 공개 저장소여야 무료 Pages가 됩니다.
2. 이 폴더의 세 파일을 저장소 루트에 올립니다.
   ```bash
   cd personal-homepage
   git init && git add . && git commit -m "GoodMondays homepage v1"
   git branch -M main
   git remote add origin https://github.com/goodmondaysljh-cyber/homepage.git
   git push -u origin main
   ```
3. 저장소 → Settings → Pages → Source `Deploy from a branch` → Branch `main` / `/ (root)` → Save.
4. 1~2분 뒤 `https://goodmondaysljh-cyber.github.io/homepage/` 에서 열립니다.
5. 나중에 개인 도메인을 붙이려면 Settings → Pages → Custom domain 에 도메인을 입력하고 DNS에 CNAME을 추가합니다.

## 공개 정보 원칙

- 공개해도 되는 것만 넣었습니다: 활동명(GoodMondays · 이정호), 공개 이메일 `goodmondays@naver.com`, 인스타 3계정, GitHub, 지역 단위(포항 대도동).
- 넣지 않은 것: 집 주소, 휴대폰 번호, 생년월일, 사업자등록번호, 호실 번호·도어락 비밀번호, 게스트 실명·예약 내역.
- 숙소 문의는 이메일과 인스타 DM으로만 받고, 상세 안내는 예약 플랫폼에서 하도록 적었습니다.
