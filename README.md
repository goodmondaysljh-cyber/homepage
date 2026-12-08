# GoodMondays · 개인 홈페이지 (v3.6 — 탭형 대시보드 · 밝은 테마 · 비번 비서실 · AI 팀 비서실)

소개 · 자동화 LIVE 보드 · 포항 단기임대 안내 · 프로젝트/노트 아카이브에 **피클이 LIVE 오피스 대시보드**와
**비밀번호로 잠긴 비서실(사적 영역)**을 더한 정적 사이트입니다.
구글 드라이브에 올리는 배포본은 이미지·CSS·JS를 모두 인라인한 단일 `index.html` 한 파일입니다.

## v4.1 — 비서실 메뉴 통합 (2026-12-08)

- 정호 님 요청 `"비서실내 메뉴를 정리하자. 바로가기.매도.세금.판별기를 아카이브와 중복되는게 있으니 통합하자."`에 따라, 비서실 안에 나란히 있던 두 카드를 **`🗂️ 웹앱 아카이브` 하나로 합쳤습니다.** 상단 `🔗 바로가기 · 매도·세금 · 판별기` 카드(`.vault-tools`, 7개)를 지우고 그 자리에 아카이브 14개 카드를 올려, 겹치던 6항목(단기임대·매도·세금·Secure Vault·강의 녹음기·판별기·명함)이 한 번씩만 나옵니다.
- 바로가기 카드에만 있던 **`매일 추천 물건 리포트`는 판별기 행의 `추천 리포트 ↗` 버튼**(`./daehang.html#daily`)으로 남겼습니다.
- **암호 페이지(판별기·매도·세금)는 같은 창에서 상대 주소로 엽니다.** `sessionStorage.gm_office_session_pw`를 이어받아 비밀번호를 다시 묻지 않습니다 — 새 탭(`target=_blank`)은 세션 저장소를 물려받지 않아 잠금이 다시 뜨기 때문입니다(Chromium 실측). 나머지 앱은 새 탭 그대로이고, 홈페이지 오리진이 아닌 곳(드라이브 사본 등)에서는 배포 주소를 새 탭으로 폴백합니다.

## v4.0 — 아카이브 · 웹앱 연결 비밀번호 잠금 (2026-12-08)

- 정호 님 요청 `"아카이브에서 웹앱은 보여주시만 하고 연결은 비번을 입력해야 연결할수 있게 수정하자."`에 따라, 아카이브(`#panel-notes`)의 **보이는 것은 그대로 공개**하고 **연결만 비서실 비밀번호로 잠갔습니다**.
  - 그대로 보이는 것: 웹앱 카드 14개, 카드를 눌렀을 때의 메인화면 캡처·장점 4가지·상태 배지.
  - 잠근 연결: 모달의 `앱 열기 ↗`·`드라이브 폴더`, 아카이브 상단 드라이브 바로가기 3개(`📁 웹앱 아카이브`·`01 완료`·`02 진행 중`), 프로젝트 탭 미니게임 미리보기의 `새 탭으로 열기`.
  - 잠긴 동안에는 `href`가 `#`로 바뀌어 새 탭·우클릭으로도 바로 열리지 않고, 버튼에는 🔒가 붙습니다. 모달 하단 주소 자리(`#app-modal-url`·`#preview-url`)는 `🔒 잠금 해제 후 연결`로 바뀝니다.
- 잠긴 연결을 누르면 **비밀번호 잠금 창**(`#link-lock`)이 뜹니다. 입력한 비밀번호를 `#pickle-vault`(PBKDF2-SHA256 310,000회 + AES-256-GCM) 복호화로 검증해, 맞으면 `sessionStorage.gm_office_session_pw`에 저장하고 **비서실까지 함께 잠금 해제**한 뒤 대기하던 연결을 엽니다. 틀리면 `비밀번호가 맞지 않습니다.`를 보여 주고 열지 않습니다.
- 이미 비서실 잠금을 푼 탭이면 다시 묻지 않고, 아카이브에서 푼 경우에도 비서실이 열린 상태로 남습니다(같은 `vaultData`·세션 공유). `다시 잠그기`/`지금 바로 잠금`을 누르면 연결도 다시 잠깁니다.
- 휴대폰 팝업 차단 대비: 검증 직후 `window.open`을 시도하고, 막히면 잠금 창 안의 **`열기 ↗` 버튼**으로 바로 탈 수 있게 했습니다.
- 로그인 기록은 Firestore `homepage_login_logs`에 `page: 'archive-link'`로 남습니다(비밀번호는 보내지 않음).

## v3.9 — 드라이브 웹앱 아카이브 연동 (2026-12-08)

- 구글 드라이브 루트에 **`웹앱 아카이브`** 폴더를 만들고 `01_완료된_웹앱`(7) · `02_진행중인_웹앱`(7)로 나눠 정리했습니다. 파일은 지우지 않고 `gog drive move`로 이동만 했고, `아카이브_현황.md`를 폴더 안에 두었습니다.
  - 아카이브 <https://drive.google.com/drive/folders/1yOrcOGAhQbayJjpDrmByGhzq9MFhBNWZ> · 완료 <https://drive.google.com/drive/folders/1EgXmjCUnrBTsp1CZ_OgWrve7DP3fp4gG> · 진행 중 <https://drive.google.com/drive/folders/11Xz29nQQ6-oNOqpITDEJoG0XnFw_b8nc>
- 아카이브 탭에 **상태 필터**(`전체 14` / `완료된 웹앱 7` / `진행 중인 웹앱 7`), 상단 드라이브 바로가기, 앱마다 `드라이브 폴더` 버튼을 넣었습니다. 진행 중 카드는 캡처 대신 아이콘 타일 + `진행 중` 배지이고, 모달에서 “아직 배포 전” 안내와 드라이브 폴더를 보여 줍니다.
- 앱 데이터는 `personal-homepage/app.js`의 `webApps`(status·drive 폴더 ID·pros)에서 옵니다. 카드를 추가할 때 `data-app-id`만 맞추면 됩니다.

## v3.8 — 아카이브 웹앱 리스트 · 강의 녹음기 (2026-12-08)

- **아카이브 탭을 웹앱 리스트로 바꿨습니다.** 기존 글 카드 6편·카테고리 필터·대표 일러스트(`archive-notes.jpg`)를 모두 지우고, `03 — Web Apps · 직접 만들어 쓰는 웹앱` 아래에 직접 만든 웹앱 7개를 카드로 늘어놓았습니다 (단기임대 `JH-web-project` · Secure Vault `vault-jh` · 미니게임 `play11-site` · 명함 `card-studio` · 강의 녹음기 `lecture-recorder` · 대항력 판별기 `daehang.html` · 매도·세금 `sale-tax.html`).
- 카드를 누르면 **메인화면 캡처 + 장점 4가지 + 앱 열기** 모달(`#app-modal`)이 열립니다. 캡처는 실제 사이트를 브라우저로 열어 찍어 `assets/app-*.jpg`(총 240KB)로 넣었고, 목록의 썸네일을 그대로 모달에 옮겨 쓰기 때문에 단일 파일 빌드에서도 data URI로 그대로 보입니다.
- 판별기·매도·세금은 **잠금 화면만** 캡처했습니다(개인정보 0). `verify_no_plaintext.py` 통과.
- **강의 녹음기 추가**: 드라이브 `강의 녹음기/index.html`(170,959 bytes, React+Babel 단일 파일)을 `lecture-recorder/index.html`로 배포하고, 비서실 바로가기(`vault-tools-list`)에 `🎙️ 강의 녹음기` 카드를 넣었습니다. 주소: `/homepage/lecture-recorder/`.
- 다시 빌드: `python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"` → `python3 personal-homepage/verify_no_plaintext.py` → `tmp/drive_homepage/index.html`(1,360KB)을 `tmp/homepage-repo/index.html`과 드라이브 `index.html`(`14KY-y0hh_TtPDxN5CXBwx81ih-1VeUaP`)에 덮어씁니다.

## v3 개편 (2026-11-30)

- 긴 세로 나열(공개 7,415px / 모바일 11,066px)을 **상단 컴팩트 히어로 + 탭형 대시보드**로 바꿨습니다.
  탭: `한눈에 보기` · `LIVE` · `스테이 · 프로젝트` · `아카이브` · `🔒 비서실` (v3.5에서 `인스타 채널` 탭 제거).
- 배경을 화이트/슬레이트(`#ffffff`·`#f7fafc`)로 밝히고, 비서실도 민트 틴트의 라이트 카드로 통일했습니다.
- 탭은 해시(`#live`, `#office` …)와 연결되어 링크로 바로 열립니다. 잠금 해제는 비서실 탭 안에서만 동작합니다.

## v3.1 — AI 팀 비서실 (2026-12-01)

- 비서실(잠금 해제 후)의 'AI 비서 바로가기'를 **'AI 팀 비서실 (피클이 × 부이 × 키링)'** 보드로 올렸습니다.
  상단에 3D 클레이 일러스트(`assets/ai-team-office.png`), 아래에 세 비서 카드(데스크톱 3열 · 모바일 1열).
- 피클이(ㅍ)는 가동 중 상태와 담당(경매 대항력 분석 · 단기임대 · 시트/메일 자동화), 부이(`vooy.com/ko`)·키링(`agentic.shopport.ai/keyring/landing`)은 새 탭으로 열립니다.
- 비밀번호 잠금(AES-256-GCM · PBKDF2-SHA256)과 오늘 챙길 일 · 단기임대 · 일정 데이터 구조는 그대로입니다.

## v3.2 — 업무 분장 · 원클릭 요청문 (2026-12-01)

- 비서실의 세 비서 카드를 **정적 HTML에서 암호화 페이로드 렌더링으로 바꿨습니다.** 역할·쓸 때·담당·크레딧 기준이 모두 `data/pickle-office-private.json`의 `team`에서 오고, 평문으로는 `index.html`에 남지 않습니다(잠금 해제 후에만 그려짐).
- 각 카드: **피클이(실행·자동화 전담) · 부이(이동 중 빠른 비서) · 키링(쇼핑·생활 조회)** — 쓸 때, 담당 칩, `피클이 크레딧 0` 배지, 상태/앱 링크.
- 보드 아래 **크레딧 절약 스케줄**(`creditPlan`)과 **바로 쓰는 요청문**(`team[].prompts`, 부이·키링 각 3개)을 붙였습니다. 각 요청문의 `복사` 버튼은 클립보드 복사 후 `복사됨 ✓` 로 바뀌고 2.2초 뒤 되돌아갑니다(클립보드 API 불가 시 textarea 폴백).
- 비서실 현황을 **2026-12-01 15:30 KST** 기준으로 갱신했습니다(자리톡 103호 운영중 · 202호 화장실 사진 대기 · 스케줄 4종 빈도 축소).

## v3.3 — 공개 LIVE 탭 12-01 기준 갱신 (2026-12-01)

- 공개 `#live` 보드를 **2026-12-01 15:20 KST** 스냅샷으로 갱신했습니다. 인스타 3채널 당일 현황(여의도 기상청 07:30 카드+릴스, AI 레이더 08:00 카드 발행 / 직장인 한그릇 17:30 예정)에 오늘 게시물 링크를 연결했습니다.
- 12-01 크레딧 절약으로 빈도를 줄인 4종을 반영했습니다: 텔레그램 AI 뉴스 **매일 08:00 1회**, 단기임대 웹 호스트센터 대조 **매일 20:00 1회**(예약 메일 동기화는 5분), 포항 AI 강좌 알림 **매주 월·목 09:30**, 현금 파이프라인 아이디어 **매주 월·금 08:00**.
- LIVE 왼쪽에 **주간 루틴**(월·목 강좌 / 월·금 현금 파이프라인 / 일 노션 아카이브) 카드를 더하고, `한눈에 보기`의 오늘 발행·자동화 카드도 같은 기준으로 맞췄습니다.
- 공개 영역에는 여전히 게스트 실명·연락처, 호실·도어락 PIN, 계정 비밀번호를 넣지 않았습니다.

## v3.4 — 판별기 · 데일리 리포트 연결 (2026-12-05)

- 비서실(잠금 해제 후) 맨 위에 **「⚖️ 판별기 · 데일리 리포트」 카드**를 넣었습니다. 두 버튼이 암호화된 판별기 페이지 `./daehang.html`(추천 물건 탭은 `./daehang.html#daily`)로 바로 열립니다.
- 그 페이지는 `programs/daehang_extinction/index.html` 전체를 **비서실과 같은 PBKDF2-SHA256(310,000회) + AES-256-GCM**으로 잠근 별도 파일입니다. 비밀번호는 비서실과 같은 것을 쓰고, 잠금 화면에서는 비밀번호 입력만 보이다가 맞으면 판별기·추천 물건·사례 135건이 그려집니다. `🏠 홈으로`(`./`) 링크 포함.
- 비서실 현황을 **2026-12-05 00:10 KST**로 갱신했습니다 — 자리톡 **103·202호 모두 운영중**(202호는 12-01 15:34 재검수 통과) · 오늘 할 일 4건.
- 재빌드: `python3 personal-homepage/build_single.py --password '…' --forbid '1730'` → `tmp/drive_homepage/index.html`. 판별기 페이지는 `python3 programs/daehang_extinction/build_encrypted_page.py`(비밀번호는 `secrets/homepage_vault_password.txt` 또는 `PICKLE_VAULT_PASSWORD`), 매일 리포트 반영 때는 `apply_daily_report.py --publish`가 둘 다 처리합니다.

## v3.5 — 인스타 채널 정리 · 현재 루틴 반영 (2026-12-05)

- 2026-12-04 08:07 정호 님이 인스타 콘텐츠 생성을 중단하면서 **「인스타 채널」 템플릿·탭을 통째로 제거**했습니다. 탭은 `한눈에 보기 / LIVE / 스테이 · 프로젝트 / 아카이브 / 🔒 비서실` 5개이고, 해시 라우팅(`#live`·`#stay`·`#notes`·`#office`)도 5탭 기준으로 정리했습니다.
- `한눈에 보기`·`LIVE`·비서실 문구를 **실제 돌아가는 루틴**으로 바꿨습니다: 07:29 아침 브리핑 / 08:00 텔레그램 AI 뉴스 / 평일 09:00 전국 경매 대항력 분석(요일별 권역, 주거 7·상가 3) / 20:00 단기임대 3사 웹 대조 / 5분 시트 작업함·예약 메일 동기화. 주간 고정 루틴(월·목 AI 강좌, 월·금 현금 파이프라인, 일 노션 아카이브)은 그대로입니다.
- 인스타 3계정 링크·배지·카드·LIVE 링크를 모두 걷어내고, 문의 카드의 링크 칩은 GitHub · PLAY11 · 경매·스테이로 교체했습니다. `아카이브`의 '콘텐츠·수익화' 필터는 '자동화·수익화'로, 대표 글도 자동화 루틴 설계기로 바꿨습니다.
- 비서실 데이터(`data/pickle-office-private.json`)의 피클이 담당 설명·가동 스케줄 수(10개)·크레딧 표기·오늘 할 일을 12-05 기준으로 갱신했습니다.

## v3.6 — 비서실 '매도·세금 관리' 암호 페이지 (2026-12-05)

- 단기임대 관리(JH-web-project)의 '설정' 안에 있던 **매도·세금** 탭을 비서실 전용 암호 페이지로 옮겼습니다. JH-web-project는 메뉴를 `설정`으로 정리하고 매도·세금·엑셀 업로드 탭을 제거했지만, Firestore `appData`/`saleTaxData` 동기화와 `POHANG_DAEDO_SALE_TAX_V1` 키는 그대로 둬서 저장 데이터는 유실되지 않습니다.
- 새 파일: `sale-tax-src.html`(평문 원본) → `build_sale_tax_page.py` → `sale-tax.html`(암호화 배포본, `daehang.html`과 같은 PBKDF2-SHA256 310,000회 + AES-256-GCM, AAD `sale-tax-v1`). 비밀번호는 `secrets/homepage_vault_password.txt` 하나로 비서실·판별기·매도·세금이 같습니다.
- 비서실 `#office`의 바로가기 목록에 **🧾 매도·세금 관리(`./sale-tax.html`)** 카드를 넣었습니다. 비서실에서 잠금을 풀고 넘어오면 `sessionStorage(gm_office_session_pw)`로 비밀번호 재입력 없이 열리고, 직접 주소로 들어오면 잠금 화면이 나옵니다.
- 내용: 양도세 3시나리오 · 경매취득 원가 계산기(취득 6 + 자본적지출 9 + 도배·장판 옵션) · 임대차표·수익률 · 매도 체크리스트 18항목.
- **2026-12-08 개편**: 특정 물건(포항 대도동) 표기·기본값을 모두 지우고, 상단 **물건 1~5 선택 바 + 물건 제목 입력칸**으로 5건을 따로 저장·수정합니다. 저장 키는 `localStorage(GM_SALE_TAX_MULTI_V2)`(물건별 `title`·`expectedSalePrice`·`brokerageFee`·`auctionCosts`·`auctionDocsChecked`·`tenancyUnits`·`checkedItems`). 임대차표는 `+ 세대 추가`/행 `삭제`로 세대 수를 자유롭게 맞춥니다. 예전 `POHANG_DAEDO_SALE_TAX_V1` 값은 읽지 않되 지우지도 않습니다.
- 재빌드·검사:
  ```bash
  python3 personal-homepage/build_sale_tax_page.py
  python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"
  python3 personal-homepage/verify_no_plaintext.py tmp/drive_homepage/index.html personal-homepage/sale-tax.html
  ```

## v3.7 — 내 로고 · 미니게임 미리보기 · 아카이브 대표 그림 (2026-12-06)

- 상단 배지·히어로의 피클이 로고를 **정호 님 개인 로고**(드라이브 `J_HO LOGO.png` — 초록 잎 리본)로 바꿨습니다. 서명(`J_HO`)을 잘라낸 잎 마크를 `assets/brand-mark.jpg`로 만들고 헤더 배지·히어로 브랜드 카드에 쓰며, 파비콘(ㅍ)도 `assets/brand-favicon.png`(잎 마크)로 교체했습니다. 피클이 아바타·팀 오피스 일러스트는 비서실(`#office`) 안에만 남겼습니다.
- `PLAY11` 표기를 **`미니게임`**으로 바꿨습니다. 링크 URL은 `play11-site` 그대로이고, 사이트가 16개 게임으로 늘어난 만큼 `11가지`·`11 games`·아트 숫자도 16으로 맞췄습니다.
- `만들어서 쓰는 것들`의 **미니게임** 항목을 누르면 메인화면 **미리보기 모달**이 뜹니다(`assets/preview-minigame.jpg`, 390px 모바일 캡처 720×1558). 모달에서 `새 탭으로 열기 ↗`로 이동하고, ESC·배경 클릭·✕로 닫힙니다. 페이지가 아니라 아직 글인 나머지 두 항목(AppSheet 파이프라인·경매 노트)은 지금처럼 `프로젝트` 섹션으로 이동합니다.
- 미리보기 캡처는 같은 날 `play11-site`의 표기까지 `미니게임`으로 바꿔 배포한 뒤(커밋 `8ea3f9b`) 새 메인화면으로 다시 떠 교체했습니다.
- `아카이브`(`#panel-notes`) 상단에 대표 일러스트 `assets/archive-notes.jpg`(1536×659, `images`로 생성)와 캡션을 넣었습니다.

## 파일
| 파일 | 역할 |
| --- | --- |
| `index.html` | 페이지 본문(모든 섹션, 로컬 개발용 — `styles.css`·`app.js`·`assets/` 참조) |
| `styles.css` | 디자인 토큰·레이아웃·반응형·다크모드·LIVE 보드·비서실 |
| `app.js` | 테마, 모바일 메뉴, 스크롤 리빌, 글 목록, 이메일 복사, **비서실 복호화(AES-GCM)** |
| `data/pickle-office-private.json` | 비서실에 넣을 사적 데이터(평문 원본, 빌드 때만 사용) |
| `sale-tax-src.html` · `build_sale_tax_page.py` · `sale-tax.html` | 매도·세금 관리 원본 / 암호화 빌드 스크립트 / 암호화 배포본 |
| `build_single.py` | 단일 파일 빌드 + 비밀번호 암호화 스크립트 |
| `assets/` | `brand-mark.jpg` · `brand-favicon.png`(내 로고·파비콘), `archive-notes.jpg`(아카이브 대표 그림), `preview-minigame.jpg`(미니게임 메인화면 미리보기), `pickle-office-badge`(비서실 피클이 아바타), `ai-team-office.png`(AI 팀 비서실 일러스트) |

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
