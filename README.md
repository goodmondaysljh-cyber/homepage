# GoodMondays · 개인 홈페이지 (v3.6 — 탭형 대시보드 · 밝은 테마 · 비번 비서실 · AI 팀 비서실)

소개 · 자동화 LIVE 보드 · 포항 단기임대 안내 · 프로젝트/노트 아카이브에 **피클이 LIVE 오피스 대시보드**와
**비밀번호로 잠긴 비서실(사적 영역)**을 더한 정적 사이트입니다.
구글 드라이브에 올리는 배포본은 이미지·CSS·JS를 모두 인라인한 단일 `index.html` 한 파일입니다.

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
- 내용: 양도세 3시나리오 · 경매취득 원가 계산기(취득 6 + 자본적지출 9 + 도배·장판 옵션) · 7세대 임대차표·수익률 · 매도 체크리스트 18항목. 입력값은 `localStorage(POHANG_DAEDO_SALE_TAX_V1)`에 자동 저장되고, JH-web-project와 같은 오리진이라 기존 값이 그대로 이어집니다.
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

## v3.8 — 잠금 해제 시도 알림 (2026-12-08)

- 비서실(`#office`), 판별기(`daehang.html`), 매도·세금(`sale-tax.html`)에서 **비밀번호를 직접 입력해** 잠금 해제를 시도하면 성공/실패를 Firestore `vault-jh` 프로젝트의 `homepage_login_logs` 컬렉션에 한 줄 남깁니다.
- 기록 필드는 `ts`(브라우저 ISO 시각), `page`(`office`/`daehang`/`sale-tax`), `status`(`success`/`fail`), `ua`(OS·브라우저 요약), `ref`(리퍼러)뿐입니다. **비밀번호는 전송·저장하지 않습니다.** 결과는 기다리지 않는 `fetch` POST이고, API 키 없이 Firestore REST 주소만 씁니다.
- 같은 탭의 `sessionStorage.gm_office_session_pw`로 자동 복원되는 경우(비서실에서 판별기·매도세금으로 이어 열기)는 기록하지 않습니다.
- 보안 규칙은 `secure-vault-repo/firestore.rules` — 생성만 비인증 허용(필드·길이·허용값 고정), 읽기·수정·삭제는 소유자 UID만.
- 알림은 정기 작업 `scheduled-actions/🔐-홈페이지-비서실-로그인-알림`(5분 간격, `check.sh`)이 새 기록을 읽어 앱 메시지로 알립니다.

## v3.9 — 비서실 메뉴 통합 (2026-12-08)

- 비서실(`#office`) 안에 나란히 있던 두 카드를 **`🗂️ 웹앱 아카이브` 하나로 합쳤습니다.** 상단 `🔗 바로가기 · 매도·세금 · 판별기` 카드(`.vault-tools`, 7개)를 지우고, 그 자리에 웹앱 아카이브 14개 카드를 올렸습니다. 두 카드에 겹쳐 있던 단기임대·매도·세금·Secure Vault·강의 녹음기·판별기·명함 6항목이 한 번씩만 남습니다.
- 바로가기 카드에만 있던 **`매일 추천 물건 리포트`는 판별기 행의 `추천 리포트 ↗` 버튼**(`./daehang.html#daily`)으로 남겼습니다. 누르면 추천 물건 탭이 바로 열립니다.
- **암호 페이지는 같은 창에서 엽니다.** 판별기·매도·세금은 `./daehang.html`·`./sale-tax.html` 상대 주소로 이동해 `sessionStorage.gm_office_session_pw`를 그대로 이어받습니다. 새 탭(`target=_blank`)은 세션 저장소를 물려받지 않아 비밀번호를 다시 물어보기 때문입니다(Chromium 실측). 나머지 앱은 지금처럼 새 탭입니다. 홈페이지 오리진이 아닌 곳(드라이브 사본 등)에서 열렸을 때는 기존처럼 배포 주소를 새 탭으로 줍니다.
- 비서실 헤더 설명·`열리면 보이는 것` 목록도 중복을 덜어 한 줄로 정리했고, 쓰지 않게 된 `.vault-tools`·`.vtool*` CSS를 지웠습니다. `verify_no_plaintext.py` 통과(5탭·사적 문자열 0건).

## v4.0 — 비서실에 회비·영수증 자동 정산기 연결 (2026-12-09)

- 드라이브 `회비·영수증 자동 정산기/회비 & 영수증 자동 정산기/index.html`(은성 스터디 회비·지출 장부, React+Tailwind+Babel 171KB)을 **암호 페이지 `dues.html`로 배포**했습니다(커밋 `3c6d02a`, `https://goodmondaysljh-cyber.github.io/homepage/dues.html`).
- 구조는 매도·세금·판별기와 같습니다: `dues-src.html`(평문 원본) → `build_dues_page.py` → `dues.html`(PBKDF2-SHA256 310,000회 + AES-256-GCM, AAD `dues-v1`). 복호화한 문서는 `iframe.srcdoc`으로 넣어 CDN 스크립트·localStorage가 그대로 돌고, `다시 잠그기`는 srcdoc을 비웁니다.
- 비서실 아카이브에 **완료된 웹앱**으로 올렸고(`data-status="done"`, 요약 `완료 8 · 진행 중 6`), `OFFICE_SAME_TAB`에 `dues: './dues.html'`을 넣어 잠금을 푼 상태에서 **비밀번호 재입력 없이 같은 창**에서 열립니다. 썸네일은 잠금 화면 캡처 `assets/app-dues.jpg`(576×567).
- 로그인 알림에도 연결: `page: 'dues'`, Firestore 규칙 허용값에 `dues` 추가(`secure-vault-repo` 커밋 `eccfd15`), `check.sh`의 `PAGE_NAMES`에 `회비·영수증 정산기` 추가.
- 재빌드: `python3 personal-homepage/build_dues_page.py` → `python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"` → `verify_no_plaintext.py`(이제 `dues.html`도 검사).

## v4.1 — 회비·영수증 정산기 공개 공유 전환 (2026-12-09)

- 정호 님 지시("스터디 멤버들과 공유해야 하니 외부에서 접속 시 비서실 비번 없이 접속하게 하고 관리자 비번만 잠그자")로 **`dues.html`의 비서실 암호화를 걷어냈습니다.** 이제 `dues-src.html` 원본이 그대로 배포되어 `https://goodmondaysljh-cyber.github.io/homepage/dues.html` 링크를 아는 사람은 비밀번호 없이 "은성 스터디 회비 · 지출 장부"를 바로 엽니다. 앱 자체의 관리자 PIN(`INITIAL_SETTINGS.adminPin`, 기본 `1234`, 설정에서 변경)만 남아 회원·설정 수정은 잠겨 있습니다.
- 새 빌드 스크립트 `build_dues_public.py`: `dues-src.html`에 `<meta robots noindex,nofollow,noarchive>`(검색엔진 색인만 차단, 링크 공유는 그대로)와 `<meta referrer no-referrer>`만 넣어 `dues.html`로 씁니다. 비서실 비밀번호·사적 고정 문자열이 섞이면 실패합니다. 다시 잠그려면 `build_dues_page.py`(암호화)를 씁니다.
- `verify_no_plaintext.py`의 `check_dues`를 **비서실 비밀번호·사적 문자열 누출 확인 + 공개 앱(장부·관리자 PIN) 존재 확인**으로 바꿨습니다. 회원 실명·계좌번호·장부 원문이 평문인 것은 이제 정상입니다.
- `index.html` 아카이브 카드의 `🔒 잠금` 태그를 **`공개 공유`**로, 썸네일 `assets/app-dues.jpg`를 잠금 화면이 아닌 실제 메인화면 캡처로, 설명 문구를 "판별기·매도·세금은 잠금 / 회비 정산기는 링크 공유"로 다듬었습니다. `app.js`의 `webApps.dues.cap`도 같은 기준으로 수정했습니다(`OFFICE_SAME_TAB.dues` 유지).
- 로그인 알림 정기 작업(`scheduled-actions/🔐-홈페이지-비서실-로그인-알림`)의 대상에서 `dues.html`을 빼 **4곳**(비서실·판별기·매도·세금·아카이브 연결)으로 정리했습니다(`action.md`·`check.sh`의 `PAGE_NAMES`). Firestore 규칙의 `dues` 허용값은 예전 기록 호환을 위해 그대로 둡니다.
- 주의: 공개 페이지이므로 링크를 아는 사람은 누구나 장부 스냅샷(회원 이름·입금 내역·계좌번호)을 볼 수 있습니다. 장부는 각 브라우저 `localStorage`에 저장되므로, 이 파일을 다시 빌드·배포하지 않으면 다른 사람 화면에는 그 수정이 보이지 않습니다.
- 재빌드: `python3 personal-homepage/build_dues_public.py` → `python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"` → `python3 personal-homepage/verify_no_plaintext.py` → `homepage-repo`에 `dues.html`·`index.html`·`README.md` 복사 후 커밋·푸시 → 드라이브 `index.html`·`dues.html` 교체.

## v4.2 — 명함 복사 (표지 가림본 · 비서실 원본) (2026-12-11)

- **표지(히어로 브랜드 카드)** 오른쪽 빈 자리에 내 명함 미리보기와 `📋 명함 복사` / `저장` / `크게 보기`를 넣었습니다. 넓은 한 줄 레이아웃에서는 배너 오른쪽에, 좌우 2단(데스크톱)에서는 배너 아래에 자연스럽게 접히도록 `flex-wrap`으로 배치했습니다.
- **표지용 이미지는 번호를 실제로 지운 가림본**입니다. `tools/make_public_card.py`가 `data/cards/card-front.png`(원본)에서 휴대폰·팩스 번호 픽셀을 지우고 같은 서체(Pretendard Thin 34px)로 `010-****-****` / `***-****-****`를 다시 그려 `assets/card-front-public.png`를 만듭니다. 원본 QR은 vCard `TEL`에 휴대폰 번호를 담고 있어서, **번호를 뺀 vCard로 QR도 새로 만들었습니다**(`check_public_card`가 QR을 다시 읽어 번호가 없음을 확인).
- **복사**는 `navigator.clipboard.write([new ClipboardItem({'image/png': blobPromise})])`로 이미지 자체를 클립보드에 넣습니다. 브라우저가 막으면(사생활 보호 모드·구형 브라우저) 크게 보기 창을 열고 `이미지를 길게 눌러 저장`을 안내합니다. `저장`은 Blob URL + `a[download]`로 PNG를 내려받습니다.
- **비서실(`#office`)** 잠금을 풀면 맨 위에 `🪪 내 명함 원본` 카드가 나옵니다. 전화·팩스 번호가 들어 있는 **원본 앞면**과 `앞·뒤 합본`은 공개 `assets/`가 아니라 `data/cards/`에 두고, `build_single.py`가 빌드할 때만 읽어 **AES-256-GCM 암호문 안에** 넣습니다(`payload.cards.front` / `.frontBack`, 데이터 URI). 잠그면 이미지도 메모리에서 지웁니다.
- `verify_no_plaintext.py`에 팩스 번호 마커(`4056-4055`·`050-4056`)를 추가하고, `check_public_card()`로 **공개 명함이 원본과 같지 않은지·번호 영역을 실제로 가렸는지·QR에 번호가 없는지**를 검사합니다. 암호문·base64 안의 우연한 문자열 충돌을 피하려고 문자열 검사는 base64/암호문을 걷어낸 본문으로 합니다.
- 재빌드:
  ```bash
  python3 personal-homepage/tools/make_public_card.py          # 가림 명함 다시 만들 때만
  python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"
  python3 personal-homepage/verify_no_plaintext.py
  ```

## 파일
| 파일 | 역할 |
| --- | --- |
| `index.html` | 페이지 본문(모든 섹션, 로컬 개발용 — `styles.css`·`app.js`·`assets/` 참조) |
| `styles.css` | 디자인 토큰·레이아웃·반응형·다크모드·LIVE 보드·비서실 |
| `app.js` | 테마, 모바일 메뉴, 스크롤 리빌, 글 목록, 이메일 복사, **비서실 복호화(AES-GCM)** |
| `data/pickle-office-private.json` | 비서실에 넣을 사적 데이터(평문 원본, 빌드 때만 사용) |
| `sale-tax-src.html` · `build_sale_tax_page.py` · `sale-tax.html` | 매도·세금 관리 원본 / 암호화 빌드 스크립트 / 암호화 배포본 |
| `bid-tax-src.html` · `build_bid_tax_page.py` · `bid-tax.html` | 경매 낙찰가·세무손익 계산기 원본 / 암호화 빌드 스크립트 / 암호화 배포본 |
| `dues-src.html` · `build_dues_public.py` · `dues.html` | 회비·영수증 자동 정산기 원본 / 공개 공유용 복사 스크립트(noindex만 추가) / 공개 배포본(관리자 PIN만 잠금) |
| `build_dues_page.py` | 회비·영수증 정산기를 다시 비서실 비밀번호로 잠글 때 쓰는 암호화 빌드 스크립트 |
| `build_single.py` | 단일 파일 빌드 + 비밀번호 암호화 스크립트 |
| `assets/` | `brand-mark.jpg` · `brand-favicon.png`(내 로고·파비콘), `archive-notes.jpg`(아카이브 대표 그림), `preview-minigame.jpg`(미니게임 메인화면 미리보기), `card-front-public.png`(번호를 가린 표지용 명함), `pickle-office-badge`(비서실 피클이 아바타), `ai-team-office.png`(AI 팀 비서실 일러스트) |
| `data/cards/` | 비서실 원본 명함(앞면·앞뒤 합본, 번호 포함) — 빌드할 때만 읽어 암호문에 넣음 |
| `tools/make_public_card.py` | 원본 명함 → 번호 가림본 + 번호 없는 QR 생성 |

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

## v4.3 — 문의 게시판 · 공개 화면 정리 (2026-12-11)

정호 님 요청으로 공개 화면을 정리하고 **문의 게시판** 탭을 새로 붙였습니다.

- **상단 명함 삭제**: 헤더 우측 명함 썸네일·명함 복사/저장 모달·설정의 ‘상단 명함 썸네일’ 토글·`card-front-public.png` 참조를 걷어냈습니다. (파일은 남겨 두되 페이지는 더 이상 쓰지 않습니다.)
- **메일 통일**: 페이지의 모든 메일을 `goodmondaysljh@gmail.com`으로 바꿨습니다(상단 배지·주소 복사·`mailto:`·문의 게시판).
- **한눈에 보기 정리**: `함께 만들 일이 있다면` 카드 아래 GitHub·미니게임·경매·스테이 칩 3개와 `🔒 피클 비서실(owner only)` 카드를 삭제했습니다(비서실은 상단 탭으로만).
- **만들어서 쓰는 것들**: 미니게임 `미리보기` 버튼·미리보기 모달을 삭제하고, `프로젝트 →`를 `아카이브 →`로 바꿔 카드의 세 항목이 아카이브 탭으로 이동합니다.
- **판매용 웹앱 링크 차단**: 앱 주소(`href`)와 드라이브 폴더 ID를 공개 `app.js`/HTML에서 모두 빼고 **암호문 `data/pickle-office-private.json`의 `apps`** 로 옮겼습니다. 아카이브 탭은 화면 캡처·장점만 보여 주고, `앱 열기`·`추천 리포트`·`드라이브 폴더`·드라이브 바로가기는 비서실 잠금을 풀어 복호화한 뒤에만 만들립니다. 공개 HTML의 외부 앱 URL은 0건입니다(스테이 플랫폼 링크 3개는 예약용으로 유지).
- **문의 게시판(`#inquiry`, `💬 문의`)**: 문의 구분(숙소·현장 자동화/협업·기타)·작성자·연락처(선택)·제목·내용을 받아 ① 이 브라우저(`localStorage`, `gm-inquiries-v1`) 게시판에 등록하고 ② 같은 내용을 `mailto:goodmondaysljh@gmail.com`으로 보내며 ③ `문의 내용 복사`도 제공합니다. 목록에는 연락처를 표시하지 않습니다. 한눈에 보기·스테이의 `숙소 문의하기`는 문의 탭으로 이동하며 구분이 ‘숙소 문의’로 맞춰집니다.
  - 서버(Firestore) 공유 게시판으로 모으려면 `homepage_inquiries` 컬렉션의 create 전용 보안 규칙을 배포해야 합니다(현재 `secure-vault-repo/firestore.rules`에 없음).
- `verify_no_plaintext.py`의 탭 수 기대값을 5 → 6으로 고쳤습니다.

## v4.4 — 문의 목록 비공개 · Outlook 메일 (2026-12-11)

- **문의 목록 비공개**: 문의 작성 폼은 누구나 쓸 수 있지만, 등록된 목록은 **비서실 비밀번호**로만 열립니다. 잠겨 있으면 비밀번호 입력 상자만 보이고 목록 DOM은 비워 둡니다. 비서실 잠금을 이미 풀었으면(`vaultData`) 그대로 열리고, 여기서 푼 경우에도 비서실 잠금이 함께 풀립니다(같은 `unlockVault`, 기록 페이지는 `office`).
- **메일은 Outlook 웹메일**: `함께 만들 일이 있다면`의 `메일 보내기`와 문의 게시판의 `Outlook으로 보내기`가 `https://outlook.live.com/mail/0/deeplink/compose?to=goodmondaysljh%40gmail.com&subject=…&body=…`를 새 탭으로 엽니다(`mailto:` 없음). 표시 주소는 그대로 `goodmondaysljh@gmail.com`.
- 게시판 글은 여전히 브라우저 `localStorage`에만 남습니다. 방문자 글을 정호 님 한 곳에 모으려면 `homepage_inquiries` create 전용 보안 규칙 배포가 필요합니다.

## v4.5 — 경매 분석 소개 모달 · 문의 메일 복사 (2026-12-11)

- **`평일 경매 대항력 분석` 카드**: 우측 상단 `일정 →` 링크를 지우고 `안내 보기 →`로 바꿨습니다. 카드 전체가 클릭·Enter·Space로 열리는 `role="button"` 카드(`#ov-daehang`)입니다.
- **소개 모달(`#daehang-intro`)**: 첨부 화면 `assets/daehang-cases-preview.jpg`(1291×859, 판별기 사례 검색 135건)와 문구 `말소기준권리 · 전입일 · 점유·주소 · 배당을 입력하면 소멸 사유와 인수액을 계산합니다. 사례 135건 내장.`을 보여 줍니다. ESC·배경 클릭·✕로 닫히고, 닫으면 카드로 포커스가 돌아갑니다. **판별기(`daehang.html`) 실행 링크는 넣지 않은 순수 소개 모달**이며, 대신 "비서실을 잠금 해제하면 바로 열립니다" 한 줄만 둡니다.
- **문의 게시판**: `📋 메일 주소 복사` 버튼(`#inq-copy-mail`)을 넣었습니다. 누르면 `goodmondaysljh@gmail.com`이 클립보드에 복사되고 `복사됨 ✓`·토스트로 알립니다(클립보드 API 불가 시 textarea 폴백).
- 재빌드: `python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"` → `verify_no_plaintext.py` → `homepage-repo` 커밋·푸시 → 드라이브 `index.html` 동기화.

## v4.6 — 탈퇴 회원 복원 · 연말 마감정산/이월 (2026-12-12)

- 2026-12-11 23:58 탈퇴 회원 5명(이숙영·손명희·정진섭·김정열·주영식)을 삭제하면서 2025·2026년 입금 기록이 함께 사라져 잔액이 틀어졌습니다. 22:46 전체 엑셀 백업(`downloads/은성AI스터디그룹_회비장부_전체_2026-12-11.xlsx`)을 기준으로 **회원 5명과 입금 기록만** Firestore `dues_ledger/main_state`에 병합 복원했습니다. 그 사이 추가된 김호봉·하재웅, 2026년 12-10 지출 2건, 2027년 장부는 그대로 보존했습니다.
- 복원 후 숫자: 2025년 회비 1,550,000 + 기타 144,740 − 지출 1,468,067 = **12/31 마감 잔액 226,673원**, 2026년 이월 226,673 + 회비 1,540,000 − 지출 1,583,510 = **183,163원**, 2027년 이월 183,163원.
- 대시보드와 설정에 **연말 마감정산 · 이월** 표를 넣었습니다. 연도별 `1/1 이월 · 입금 · 지출 · 12/31 마감` 과 상태(`마감 확정` / `마감 후 변경` / `장부 자동 반영` / `진행 중` / `예정`)를 보여 주고, **12월 31일 마감 잔액이 다음 해 1월 1일 전년도 이월로 자동 적용**됩니다. 대시보드의 `전년도 이월`·`현재 잔액` 카드에도 `YYYY.12.31 마감` 표기를 붙였습니다.
- 관리자는 지난 연도를 **마감 확정**할 수 있습니다(해당 연도 `ledger.closing`에 금액·확인 시각 저장, Firestore에도 함께 저장). 확정한 해는 이후 장부를 고쳐도 다음 해 이월금이 고정되고, 표에 `마감 후 변경`으로 표시됩니다. **마감 취소**하면 장부 자동 계산으로 돌아갑니다. 확정하지 않은 해는 지금처럼 장부 기록대로 계산됩니다.
- 회원 삭제 확인창에 **`탈퇴·숨김으로 전환`**(입금 기록 보존) 대안 버튼을 넣고, 삭제 시 연도별 잔액·이월금이 바뀐다는 경고를 강화했습니다. 회원 관리 하단 안내도 같은 내용으로 고쳤습니다.
- 엑셀 `요약` 시트와 `정산 공지 복사`에도 `12/31 마감 잔액`과 `전년도 이월 (YYYY.12.31 마감)` 표기를 넣었습니다.
- 재빌드: `python3 personal-homepage/build_dues_public.py` → `homepage-repo`에 `dues.html` 복사 후 커밋·푸시 → 드라이브 `1AbvPkphxobzgufygmCmcaY2aK37dYGHj`(`index.html`)를 같은 내용으로 갱신.

### 정산기 데이터 복원 절차 (같은 일이 생겼을 때)

1. 설정 > `엑셀(.xlsx)로 전체 내보내기`로 삭제 전 백업을 먼저 받아 둡니다.
2. Firestore `vault-jh` `dues_ledger/main_state`의 `members`·`ledgers[연도].depositsByMember`만 백업과 대조해 병합합니다(다른 변경은 덮어쓰지 않음).
3. 2025년 말 잔액 → 2026년 이월 → 2026년 말 잔액이 백업 요약과 같은지 확인합니다.
4. 회원을 지울 일이 있으면 **삭제 대신 `숨김` 또는 `탈퇴·숨김으로 전환`**을 씁니다. 삭제는 입금 기록까지 지워 잔액과 이월금을 바꿉니다.

## v4.7 — 경매 낙찰가·세무손익 계산기 앱 연결 (2026-12-12)

- 2026-12-12 00:28 정호 님 `"경매 낙찰가·세무손익 계산기 웹게시해서 앱 열기 실행해줘"`로 드라이브 `웹앱 아카이브/bid/경매 낙찰가 및 세무손익계산/경매 낙찰가 및 세무손익계산-젠스파크.html`(72KB, `1uK5ie6Y_IlAHEljou5gOeDA8_zBrzj2F`)을 웹앱으로 게시했습니다.
- 새 파일: `bid-tax-src.html`(평문 원본) → `build_bid_tax_page.py` → `bid-tax.html`(암호화 배포본, 판별기·매도·세금과 같은 PBKDF2-SHA256 310,000회 + AES-256-GCM, AAD `bid-tax-v1`). 비밀번호는 `secrets/homepage_vault_password.txt` 하나로 비서실·판별기·매도·세금·경매 손익이 같습니다.
- 원본은 Tailwind CDN·FontAwesome·Google Fonts만 참고하는 단일 HTML이라 계산 로직·기본정보 자동저장(`localStorage` `auction_calculator_basic_info_v1`)을 그대로 살렸습니다. 복호화한 문서는 `iframe.srcdoc`으로 넣어 CDN 스크립트·localStorage가 그대로 돌고, `다시 잠그기`는 srcdoc을 비웁니다. 클립보드 요약 복사를 위해 iframe에 `allow="clipboard-write"`를 붙였습니다.
- `data/pickle-office-private.json` `apps.links.bid.href`에 `https://goodmondaysljh-cyber.github.io/homepage/bid-tax.html`을 넣고, `app.js`의 `bid`를 `status: 'done'`으로 바꿔 장점 4개를 실제 기능(최저매각가 자동계산 · 취득원가·금융이자 · 개인/매매사업자 세금 모드 · 목표수익 역산 권장 낙찰가)으로 다시 썼습니다. `OFFICE_SAME_TAB`에 `bid: './bid-tax.html'`을 넣어 비서실에서 잠금을 푼 상태로 **비밀번호 재입력 없이 같은 창**에서 열립니다.
- 아카이브 카드는 `data-status="done"`·`🔒 잠금`으로 바꾸고 썸네일 `assets/app-bid.jpg`(576×567, 잠금 화면 캡처)를 붙였습니다. `verify_no_plaintext.py`에 `check_bid_tax()`를 추가해 경매 계산기 원문(`auction_calculator_basic_info_v1`·`bidPriceInput`·`calcMinPriceBtn`·`realPriceTbody` 등)이 암호문 밖에 없는지 확인합니다.
- 로그인 기록: 페이지 값 `bid-tax`. Firestore 규칙(`secure-vault-repo/firestore.rules`)의 `page in [...]` 목록에 `bid-tax`를 넣어 두었으니, 규칙을 배포해야 이 페이지의 잠금 시도도 알림에 잡힙니다(배포 전에는 기록이 조용히 거부됩니다).
- 재빌드: `python3 personal-homepage/build_bid_tax_page.py` → `python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"` → `python3 personal-homepage/verify_no_plaintext.py` → `homepage-repo`에 `bid-tax.html`·`index.html`·`assets/app-bid.jpg`·`README.md` 복사 후 커밋·푸시 → 드라이브 `index.html` 교체.

## v4.8 — 데이터 확인 프로그램(tm10) 웹앱 복원·게시 (2026-12-12)

- 2026-12-12 00:32 정호 님 `"데이터 확인 프로그램 웹앱으로 복원 시켜서 웹 게시해서 앱 열기 실행해줘"`로 드라이브 `웹앱 아카이브/tm10`(`1mBbguu_THQwh5roi3w0YsxJyTnXUmvwq`)의 `index.html`(129KB)을 웹앱으로 되살려 게시했습니다. 같은 폴더의 ZEISS 성적서 PDF 2건(`SLEEVE 전항목 측정 프로그램-내경기준포함_4520_gra.pdf`·`4523_gra.pdf`)과 `재미나이/` 초안 HTML 5개는 복원 근거로만 쓰고 게시본에는 넣지 않았습니다.
- 새 파일: `tm10-src.html`(평문 원본, 144KB) → `build_tm10_page.py` → `tm10.html`(암호화 배포본, 판별기·매도·세금·경매 손익과 같은 PBKDF2-SHA256 310,000회 + AES-256-GCM, AAD `tm10-v1`, 비밀번호는 `secrets/homepage_vault_password.txt`). 복호화한 문서는 `iframe.srcdoc`으로 넣고 `다시 잠그기`는 srcdoc을 비웁니다.
- **복원하며 고친 것**: ① 원본에 박혀 있던 현장 PC 경로(`e:\2공장 생산실적\TMED 도면\...stp`)와 `file://` 자동 로드를 걷어내고, 3D 형상은 ㉠ 치수 기반 기본 CAD 모형 → ㉡ 이 브라우저(IndexedDB)에 저장해 둔 `.stp` → ㉢ 직접 올린 파일 순으로 씁니다. ② CDN(three.js·PDF.js·OpenCascade)이 막히면 대체 CDN으로 넘어가고, 그래도 없으면 3D·PDF 뷰어만 잠그고 표·2D 도면·계산은 그대로 쓰게 했습니다. ③ **표의 실측값을 직접 고칠 수 있게** 했습니다 — 고치면 편차·수정값·판정·X·Y·Z 보정이 바로 다시 계산되고 `localStorage`(20슬롯)에 저장됩니다. PDF에서 자동으로 읽은 차수는 안내줄로 "대조해서 고치라"고 알립니다. ④ 현장 전달물 추가: **CSV 저장**(UTF-8 BOM, 엑셀에서 바로 열림), **인쇄/PDF용 보정 지시서**(A4 가로, 작업자 확인란), **20슬롯 JSON 백업·복원**. ⑤ 모바일 폭(≤880px) 1열 배치와 단추 줄바꿈 정리.
- 연동: `data/pickle-office-private.json` `apps.links.tm10.href` = `https://goodmondaysljh-cyber.github.io/homepage/tm10.html`(드라이브 ID는 그대로), `app.js` `webApps.tm10`을 `status: 'done'`·장점 4개로 다시 쓰고 `OFFICE_SAME_TAB`에 `tm10: './tm10.html'`을 넣어 비서실에서 **비밀번호 재입력 없이 같은 창**에서 열립니다. 아카이브 카드는 `data-status="done"`·`🔒 잠금`·썸네일 `assets/app-tm10.jpg`(576×567, 잠금 화면 캡처 — 측정 데이터가 보이는 화면은 공개 저장소에 올리지 않음).
- 평문 검사: `verify_tm10_plaintext.py`를 따로 두어 ① 껍데기에 앱 원문 조각이 없는지(앞·중간·뒤 표본), ② 비밀번호 문자열, ③ 실명·주소·전화·사업자번호·도어락 PIN·PC 로컬 경로, ④ 복호화 왕복 일치를 확인합니다.
- 로그인 기록: 페이지 값 `tm10`. Firestore 규칙(`secure-vault-repo/firestore.rules`)의 `page in [...]` 목록에는 아직 `tm10`이 없어 **규칙을 배포하기 전까지는 기록이 조용히 거부**됩니다(알림 대상에도 아직 없음).
- 재빌드: `python3 personal-homepage/build_tm10_page.py` → `python3 personal-homepage/verify_tm10_plaintext.py` → `python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"` → `python3 personal-homepage/verify_no_plaintext.py` → `homepage-repo`에 `tm10.html`·`index.html` 복사 후 커밋·푸시 → 드라이브 `index.html`(`14KY-y0hh_TtPDxN5CXBwx81ih-1VeUaP`) 교체 + `tm10.html` 업로드.
- 실서비스 확인(2026-12-12 00:50): `tm10.html` 잠금 해제 → 앱 4슬롯·3D·표·도면 정상, 콘솔 오류 0건. 비서실 → 웹앱 아카이브 → `데이터 확인 프로그램 앱 열기` → 같은 창에서 자동 잠금 해제(`sessionStorage.gm_office_session_pw`)로 열림. 화면 캡처는 `downloads/tm10_live_*.png`.

## v4.9 — 전자입찰 웹앱(bid.html) 구축·게시 (2026-12-12)

- 정호 님 지시로 **「전자입찰」 웹앱**을 새로 만들었습니다. 코리아비드 맞춤입찰·나라장터에서 무실적에 맞는 공고를 골라 추천하고, 투찰·개찰을 누적하며, 투찰가를 계산하는 한 페이지입니다. 판별기·매도·세금·경매 손익·데이터 확인과 같은 **PBKDF2-SHA256 310,000회 + AES-256-GCM**(AAD `bid-v1`, 비밀번호는 `secrets/homepage_vault_password.txt`)으로 잠갔습니다.
- 새 파일: `bid-src.html`(평문 원본) → `build_bid_page.py` → `bid.html`(암호화 배포본). 빌드는 `data/bid-tracker.json`(투찰 4건)과 `data/koreabid_daily.json`(추천 12건)을 원본의 자리표시자에 넣은 뒤 전체를 암호화합니다. 두 JSON은 매일 09:30 「코리아비드 전국 전자입찰 매일 추천」 스케줄이 갱신하고, 같은 스케줄이 `build_bid_page.py`를 다시 돌려 `bid.html`을 재배포하는 구조입니다(필드 이름이 `bidNo`·`agency`·`baseAmount`·`deadline`처럼 달라도 빌드가 화면 형식으로 맞춰 줍니다).
- 화면 3탭: ① **오늘의 추천 공고** — 적합도(추천/검토/참고)·발주기관·키워드 필터, 카드마다 공고번호·기관·지역·업종·기초/추정·마감·개찰·추천 사유·원문 링크와 `투찰 내역에 등록` ② **투찰·패찰 추적** — 상태 필터·검색, 예정가·1위·순위·복기 메모 수정/삭제, 새 기록 추가, JSON/CSV 내보내기 ③ **투찰가 계산기** — 기초금액·사정률·낙찰하한율·안전 여유로 예정가·하한가·권장 투찰가를 내고 사정률 99.5~100.5% 민감도 표를 보여 줍니다. 상단 KPI는 추천 수·투찰 완료·개찰 완료·평균 투찰률(하한 대비)입니다.
- **투찰률 기준**: 예정가격이 있으면 `내 투찰가 ÷ 예정가격`(나라장터 표기와 같음)으로, 예정가가 없을 때만 기초금액 대비로 표시합니다. 그래서 울진 91.014%·청소년수련원 87.525%·산림환경연구원 87.547%로 기존 기록과 숫자가 맞습니다.
- 수정분은 이 브라우저 `localStorage`(`gm_bid_tracker_v1`)에 저장되고 내장 초기 데이터와 병합됩니다(삭제 표시·초기화 지원). 추천 공고를 등록하면 같은 공고번호 기록이 있으면 그 건을 수정하는 쪽으로 열립니다.
- 연동: `data/pickle-office-private.json` `apps.links.bidtracker.href` = `https://goodmondaysljh-cyber.github.io/homepage/bid.html`, `app.js`에 `webApps.bidtracker`(장점 4개)와 `OFFICE_SAME_TAB`의 `bidtracker: './bid.html'`을 넣어 비서실에서 **비밀번호 재입력 없이 같은 창**에서 열립니다. 아카이브 카드는 `assets/app-bidtracker.jpg`(576×567 잠금 화면 캡처) · `🔒 잠금`, 아카이브 숫자는 13개(완료 12·진행 중 1)로 맞췄습니다.
- 평문 검사: `verify_no_plaintext.py`에 `check_bid()`를 추가해 `gm_bid_tracker_v1`·`renderTracker`·`bid-tracker-data`·`하한 대비 평균`·공고번호·금액이 암호문 밖에 없는지 확인합니다.
- 로그인 기록: 페이지 값 `bid`. Firestore 규칙(`secure-vault-repo/firestore.rules`)의 `page in [...]` 목록에 `bid`를 추가해 두었으니, 규칙을 배포해야 이 페이지의 잠금 시도도 알림에 잡힙니다(배포 전에는 기록이 조용히 거부).
- 재빌드: `python3 personal-homepage/build_bid_page.py` → `python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"` → `python3 personal-homepage/verify_no_plaintext.py` → `homepage-repo`에 `bid.html`·`index.html`·`assets/app-bidtracker.jpg` 복사 후 커밋·푸시 → 드라이브 `index.html`·`bid.html` 동기화.

## v5.0 — 전자입찰: 구글 드라이브가 원본, 웹페이지는 불러오기 (2026-12-12)

- 정호 님 지시 `"전자입찰 구글 드라이버 폴더를 만들어서 웹앱을 저장해주고 입찰 물건을 웹페이지에 올리기전에 구글 드라이버에 저장하여 웹페이지는 불러오는 기능으로 만들어줘"`에 따라, **드라이브를 원본으로 삼는 구조**로 바꿨습니다.
- **새 폴더**: 드라이브 `웹앱 아카이브(01_완료된_웹앱)`(`1EgXmjCUnrBTsp1CZ_OgWrve7DP3fp4gG`) 아래 **「전자입찰」**(`1Na0uRumwDl8-HKq89yyNSRppEF-kHdF9`). 그 안에 `koreabid_daily.json`(`1WoJdw5zYBUfEV-rdeZs2-FXWuM8Cwbu7`)·`bid-tracker.json`(`1c3L4WpAeo36cFCRFhBVsa6fPVETgSKRG`)을 원본으로 두고, 웹앱 파일(`bid.html`·`bid-src.html`·`build_bid_page.py`)도 같은 폴더에 저장합니다.
- **설정 파일**: `data/drive_bid_config.json` — `folderId`·`folderUrl`·`dailyFileId`·`trackerFileId`·파일명만 기록(민감정보 없음).
- **빌드**: `build_bid_page.py`에 `--from-drive`(드라이브에서 두 JSON을 `gog --readonly drive download`로 `work_bid/drive/`에 내려받아 그것으로 빌드)와 `--push-drive`(로컬 JSON을 드라이브의 **기존 파일에 덮어쓰기** — `gog drive upload --replace`, ID가 없으면 폴더에 새로 올리고 설정에 기록)를 넣었습니다. `--push-drive --from-drive`를 함께 쓰면 "드라이브에 저장 → 불러와 빌드"를 한 번에 합니다. 빌드는 드라이브 폴더 링크·동기화 시각을 `bid-drive-config` 자리표시자로 원본 HTML에 넣습니다(암호문 안에만 존재).
- **웹페이지(☁️ 드라이브 불러오기 버튼)**: 상단 툴바 버튼 → 모달 3단.
  ① **폴더 바로가기**(전자입찰 폴더 · 빌드 데이터 출처 표기) ② **실시간 드라이브 동기화** — Apps Script 웹앱 URL을 `localStorage(gm_bid_drive_apps_url)`에 저장하면 페이지 로드 시·`지금 불러오기` 시 `koreabid_daily.json`·`bid-tracker.json`을 **JSONP(callback=)로 CORS 없이** 읽어 화면을 갱신. 모달 안 접이식에 **12줄짜리 Apps Script 코드 + 복사 버튼**(폴더 ID 포함)과 배포 5단계 안내. ③ **드라이브 JSON 파일 직접 불러오기** — 드라이브에서 내려받은 파일을 고르면 `recommendations`/`bids`를 보고 종류를 알아내 즉시 반영.
- 받아 온 데이터는 `localStorage(gm_bid_drive_cache_v1)`에 남겨 다음 방문에도 드라이브 최신본으로 뜨고, **내가 고친 투찰 기록(`gm_bid_tracker_v1`)은 그 위에 우선 적용**됩니다. 빌드 스크립트와 같은 규칙으로 `bidNo·agency·baseAmount·deadline` ↔ `id·org·base·closeAt`을 맞춥니다. 3탭·AES-256-GCM 잠금·비서실 자동 해제는 그대로입니다.
- 헤더에 **`☁️ 드라이브 연동`** 배지(폴더 링크), 푸터에 `데이터 출처: 구글 드라이브 · 전자입찰 (빌드 시각 · 지금 화면 동기화 시각)`을 표시합니다.
- 비서실: `data/pickle-office-private.json` `apps.links.bidtracker.drive` = `1Na0uRumwDl8-HKq89yyNSRppEF-kHdF9` → 비서실 「전자입찰」 카드에 **드라이브 폴더** 버튼이 생깁니다.
- 매일 09:30 스케줄(`🏛️ 코리아비드 전국 전자입찰 매일 추천`) 2번 절차를 "드라이브에 먼저 저장(`--push-drive`) → 드라이브에서 불러와 빌드(`--from-drive`) → 배포"로 바꿨습니다.
- 재빌드: `python3 personal-homepage/build_bid_page.py --push-drive --from-drive` → `python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"` → `cp tmp/drive_homepage/index.html personal-homepage/index.html` → `python3 personal-homepage/verify_no_plaintext.py` → `homepage-repo`에 `bid.html`·`index.html`·`README.md` 복사 후 커밋·푸시 → 드라이브 `전자입찰` 폴더에 `bid.html`·`bid-src.html`·`build_bid_page.py` 저장 + 홈페이지 드라이브 `index.html`(`14KY-y0hh_TtPDxN5CXBwx81ih-1VeUaP`)·`bid.html`(`1t2LAYajy70KQMpEj8pRuTx-L4hXaeF3H`) 갱신.

## v5.1 — 비서실 「앱 열기」는 항상 새 창 (2026-12-12)

정호 님 지시 `"비서실의 앱열기는 항상 새창으로 열어줘"`로, v3.9부터 쓰던 '같은 창에서 열기'(`OFFICE_SAME_TAB`)를 걷어냈습니다.

- 비서실(`#office`)의 **모든 「앱 열기」·「추천 리포트」·「관리 페이지 열기」가 `target="_blank" rel="noopener noreferrer"`** 로 새 창(새 탭)에서 열립니다. 홈페이지 오리진(깃허브 페이지·로컬)에서 열었을 때는 암호 페이지도 이 오리진의 상대 주소(`./daehang.html` 등)로 엽니다.
- `target=_blank` 만 쓰면 새 탭이 `sessionStorage` 세션을 물려받지 않아 판별기·매도·세금·경매 손익·전자입찰·데이터 확인이 비밀번호를 다시 물어봅니다(Chromium 실측). 그래서 `app.js`의 `openInNewTab()`이 **빈 창을 먼저 열어 잠금을 푼 비밀번호를 새 탭 `sessionStorage`에 옮겨 담은 뒤 주소로 보냅니다** — 새 탭에서도 잠금 화면 없이 바로 열립니다. 새 탭의 `window.opener`는 `null`로 끊고, 가운데 클릭·Ctrl+클릭처럼 브라우저가 직접 여는 경우는 세션 없이 새 탭이 열립니다(필요하면 그 탭에서 비밀번호 입력).
- 비서실 아카이브 카드의 안내 문구도 "앱 열기는 모두 새 창(새 탭)으로 열립니다"로 고쳤습니다.
- **주의 — `personal-homepage/index.html`은 빌드 입력 템플릿입니다.** 12-12 v5.0 절차의 `cp tmp/drive_homepage/index.html personal-homepage/index.html`을 실행하면 템플릿이 빌드 결과물로 덮여 다음 `build_single.py`가 실패합니다(템플릿에는 `<link rel="stylesheet" href="styles.css">`·`<script src="app.js"></script>`·`{}` 자리표시자가 있어야 함). 이번에 그 상태에서 템플릿을 복원했습니다. 배포는 `build_single.py` → 결과물을 `homepage-repo/index.html`과 드라이브 `index.html`(`14KY-y0hh_TtPDxN5CXBwx81ih-1VeUaP`)로 복사하는 방식으로 합니다.
- 실서비스 확인(2026-12-12 19:4x): 30개 연결 링크 전부 `_blank`+`noopener noreferrer`, 「앱 열기」 12개 위반 0, 판별기·매도세금·부동산·경매손익·전자입찰·데이터확인·추천리포트·회비정산 모두 새 탭에서 잠금 화면 없이 열림, 콘솔 오류 0건(`personal-homepage/qa/verify_office_newtab.py`).

## v5.1 — 과거 개찰 1,436건 분석 · 엑셀(.xlsx) 내보내기 · 나라장터 진행 표시 (2026-12-12)

- 정호 님 지시 `"전자입찰 내보내기 csv 파일이 다 깨져(첨부). 전자 입찰 나라장터에서 진행되는 결과를 잘 표시해주고 입찰 금액은 과거 사례를 1000건 이상 분석해서 낙찰 확율을 높을 수 있는 금액을 제시해줘"`에 따라 세 가지를 고쳤습니다.
- **과거 개찰 1,436건 통계** — 코리아비드 낙찰정보 > 용역 결과에서 업종 `위생관리용역업(216140)`·`건물(시설)관리용역(217130)`, 최근 1년(2026-03-31~2026-12-11) 개찰완료 공고 1,460건을 골라, 건별 개찰결과 상세에서 기초금액·예정가격·사정률·참여업체수·낙찰순위 투찰률·하한선 미달 표시를 읽어 1,436건을 집계했습니다(`data/bid_history_stats.json`, 드라이브 `1zdnjpO2TiZw1MYjtMPQX8qYbEXzojXzL`).
  - 사정률(예정가/기초×100) 중앙값 99.923% · Q1 99.436 · Q3 100.339 · 최빈 100.00~100.25%.
  - 1위 낙찰자의 투찰률(기초 대비) 중앙값 88.017% · Q1 87.508 · Q3 88.844.
  - 하한율 분포는 87.995%(673건) > 87.745%(445건) > 89.995%(268건) 순.
- **권장 투찰가** — 추천 공고 카드마다 `과거 N건 분석 권장 투찰가` 박스(표준 금액·기초 대비 %·적용 사정률·하한가·전략 3버튼)를 넣고, 계산기 탭에 **보수적(75백분위)/표준(중앙값)/공격적(25백분위)** 3전략 카드와 **사정률 분포 차트·표**를 붙였습니다. 계산기의 사정률 기본값도 과거 중앙값으로 시작합니다.
- **내보내기** — ① `엑셀(.xlsx)로 내보내기`를 메뉴 첫 항목으로 추가(외부 라이브러리 없이 ZIP+XLSX를 직접 생성, 열 너비·`#,##0`/`0.000` 서식, 머리글 고정·녹색 헤더). ② CSV는 `TextEncoder` 결과 앞에 **UTF-8 BOM 바이트(EF BB BF)를 직접 붙여** 엑셀에서 한글이 깨지지 않게 했고, `2.28E+08` 지수 표기를 없앴습니다.
- **나라장터 진행 표시** — 투찰·패찰 카드에 `나라장터 투찰 전 / 투찰완료·개찰대기 / 개찰완료·낙찰·패찰` 단계 배지와 `투찰마감 D-3일 전`·`개찰 1일 지남` 배지, 사정률(%), 1위 낙찰가·낙찰하한가와 내 투찰가의 차이(원·%p), 나라장터 공고검색·코리아비드 개찰 바로가기를 넣었습니다.
- 빌드: `build_bid_page.py`가 세 번째 JSON(`bid_history_stats.json`, `statsFileId`)까지 `--push-drive`/`--from-drive`로 다루고 `bid-history-stats` 자리표시자에 주입합니다.
- 검증: `personal-homepage/qa/test_bid_v2.py` — 추천 권장박스 12개·전략버튼 36개, 추적 배지 8개·차이 줄 7개·링크 8개, 전략카드 3개·분포막대 25개, xlsx ZIP 유효(openpyxl 로드, `#,##0` 서식), CSV 첫 3바이트 `EF BB BF`, 콘솔 오류 0건.

## v5.2 — 「과거 개찰 사례 1,436건」 뷰어 · 분석 엑셀(.xlsx) · 드라이브 연동 (2026-12-12)

정호 님 지시 `"드라이브 폴더에 만들어주고 개찰 사례를 투찰기 계산기에서 열어서 볼수 있도록 해줘."`에 따라,
코리아비드 **낙찰공고 목록**에서 실제 개찰 완료 공고 **1,436건**을 다시 받아 웹앱 계산기 탭에서 바로 열람·검색·계산기 적용까지 되게 했습니다.

- **수집(목록 기준)** — 코리아비드 `낙찰공고` 목록의 `엑셀문서받기(common_excel.php)`를 `lstViewList=1000`으로 받아
  위생관리용역업(6,356행)·건물(시설)관리용역(2,336행) 최근 1년(2025-12-12~2026-12-12) 목록을 확보하고,
  낙찰업체가 있는 개찰 완료 공고 중 **최신 1,436건**(2026-11-16~2026-12-11)을 골랐습니다.
  스크립트: `build_bid_cases_from_list.py` → `data/bid_history_cases.json` (398 KB).
- **없는 값은 비웠습니다** — 사정률·예정가격·낙찰하한율·1위 금액·1위 투찰률·참여업체수는 개찰결과 **상세 화면에만** 있어
  목록에는 없습니다. 추정하지 않고 `null`/`—`로 두고, 그 통계는 v5.1의 상세 분석(1,436건, 2026-03-31~12-11)을 요약 시트·차트에 그대로 남겼습니다.
- **엑셀(.xlsx)** — `build_bid_cases_excel.py` (openpyxl). `data/과거_개찰사례_1436건_분석.xlsx`
  - 시트 1 `요약·통계`: ① 목록 요약(건수·개찰일 범위·업종·기초금액 있는/없는 건·금액대 분포) ② 상세 개찰결과 기반 통계(사정률 분포표·하한율별·금액대별 1위 투찰률)
  - 시트 2 `개찰사례_1436건`: 순번·공고번호·공고명·발주처·업종·지역·개찰일·투찰마감일·기초금액·낙찰업체·(사정률·예정가·하한율·1위 금액·투찰률·참여 — 빈칸)·상세 링크. 틀 고정(C2), 자동 필터, 금액 `#,##0`, 비율 `0.000`, 하이퍼링크.
- **웹앱 「투찰가 계산기」 탭** — `과거 개찰 사례 1,436건 열기` 버튼 + `드라이브 엑셀(.xlsx) 열기`·`드라이브 폴더` 링크.
  모달에서 **공고명·발주처·공고번호 검색**, **업종 필터**(전체/위생관리용역업/건물(시설)관리용역), **정렬**(최신 개찰·기초금액 큰/작은 순·발주처순),
  **한 쪽 50건 페이지네이션**, 행마다 **계산기 적용**(기초금액을 계산기에 넣고 적용 사례를 계산기 아래에 표시 — 공고명·발주처·업종·개찰일·낙찰업체·코리아비드 링크),
  `공고 상세 ↗`(코리아비드 공고번호 검색). 하한율·사정률 열이 없는 목록 데이터에서는 해당 필터·정렬을 숨깁니다.
- **드라이브 연동** — `drive_bid_config.json`에 `casesFileId`·`excelFileId`·`excelUrl` 추가. `build_bid_page.py --push-drive/--from-drive`가
  네 번째 JSON(`bid_history_cases.json`)까지 올리고 내려받아 `bid-history-cases` 자리표시자에 주입합니다.
- 검증: `qa/test_bid_cases.py` — 카드 1,436건 표시, 모달 50행·1/29쪽, 검색 '청소' 986건, 업종 건물 217건, 정렬·페이지 넘김,
  계산기 적용(1,003,567,000원 → 권장 904,470,000원), 모바일 390px 가로 넘침 0, 콘솔 오류 0.

## v6.0 — 웹앱 5종 Firebase 자동 동기화 (2026-12-12)

정호 님 지시 `"홈페이지에 등록된 웹앱은 모두 파이어베이스를 사용해서 자동 동기화 할수 있는 방식으로 바꿔줘."`에 따라,
잠금 페이지 5종(**매도·세금 `sale-tax` · 경매 낙찰가·세무손익 `bid-tax` · 부동산 수익률 `estate` · 데이터 확인 `tm10` · 전자입찰 `bid`**)의
브라우저 저장값을 Firebase(Firestore `vault_data`)와 **양방향 자동 동기화**합니다.

- **구조** — `tools/gm_cloud_sync.js`(동기화 모듈) + `tools/cloud_sync.py`(빌드 때 삽입). 각 `build_*_page.py`가 원본을 읽은 뒤
  `cloud_sync.inject(source, app)`로 **암호화되기 전 원문**에 스크립트를 붙이고, 그 다음 통째로 잠급니다.
  그래서 Firebase 계정·API 키는 **암호문 안쪽**에만 있고 평문 껍데기 HTML·저장소에는 없습니다(`verify_no_plaintext.py`가 비밀번호를 검사).
- **문서** — 앱마다 문서 하나: `vault_data/sale_tax_v1`(`GM_SALE_TAX_MULTI_V2`) · `bid_tax_v1`(`auction_calculator_basic_info_v1`) ·
  `estate_v1`(`estate_saved_targets_v1`) · `tm10_v1`(`SLEEVE_859541_TM10_SLOTS_V3`) · `bid_tracker_v1`(`gm_bid_tracker_v1`).
  값은 `items[localStorage키] = { t: 마지막 수정 ms, v: 값 }` 형태이고, 삭제는 `d: true` 표시로 남겨 다른 기기에서도 지워집니다.
  (`secure-vault-repo/firestore.rules`의 `vault_data/{docId}` 소유자 UID 규칙을 그대로 씁니다 — 규칙 재배포 불필요.)
- **동작** — ① 앱을 열면 클라우드 최신본을 먼저 확인해 이 기기 값과 병합(클라우드가 더 새로우면 반영 후 앱을 한 번 다시 그림,
  이때만 바깥 껍데기를 새로 고침) ② 앱이 값을 고치면 2.5초 안에 감지해 1.5초 디바운스로 자동 저장 ③ 45초마다(화면이 보일 때) 확인
  ④ 탭을 닫거나 가릴 때 마지막 변경을 즉시 올림(keepalive).
- **화면** — 오른쪽 아래 작은 배지 `☁️ 동기화됨 21:47` / `저장 중…` / `⚠️ 동기화 안 됨` / `⬇️ 새 내용 있음`.
  누르면 패널: 앱·상태·마지막 저장·마지막 확인·문서 경로 + `지금 확인`·`새 내용 불러오기`·`이 기기 내용 올리기`.
- **인증** — `identitytoolkit` 비밀번호 로그인은 **기기당 한 번**만 하고(refresh 토큰을 `localStorage(gm_sync_auth_v1)`에 보관),
  이후에는 `securetoken` refresh로 갱신합니다. (Firebase는 짧은 시간에 비밀번호 확인을 반복하면 `QUOTA_EXCEEDED`로 막습니다.)
- **큰 값** — 한 값이 400KB를 넘으면 `vault_data/<문서>-k<hash>-<n>` 조각 문서로 나눠 저장하고 읽을 때 다시 합칩니다(문서 1MiB 제한 회피).
- **충돌 규칙** — 키 단위 마지막 수정 시각 비교. 앱을 연 직후(첫 확인)에는 **클라우드 최신본이 우선**이고, 열어 둔 채로 고친 값은
  **이 기기 값이 우선**입니다. 이 기기에서 처음 동기화할 때 클라우드 값과 다르면 이 기기 값을 올리고 클라우드 값은
  `localStorage(gm_sync_backup_v1:<문서>:<키>)`에 백업합니다(패널에 안내).
- **오프라인** — 네트워크가 없으면 배지가 `오프라인 · 이 기기에만 저장`/`동기화 안 됨`으로 바뀌고, 앱은 지금처럼 브라우저에 저장합니다.
  연결이 돌아오면 자동(또는 `지금 확인`)으로 맞춥니다.
- **검증** — `qa/test_cloud_sync.py`(5개 앱: 잠금 해제 → 배지 → 값 고치면 클라우드 저장 → 다른 기기 값 감지·반영 → 창을 새로 열면 자동 반영 →
  콘솔 오류 0), `qa/test_cloud_sync_devices.py`(브라우저 3개로 기기 3대 흉내 + 29KB 값을 15조각으로 나눠 저장·복원).
  실서비스 확인(2026-12-12 21:49): `https://goodmondaysljh-cyber.github.io/homepage/sale-tax.html` 잠금 해제 → `☁️ 동기화됨`,
  `GMCloudSync.doc = sale_tax_v1`, 콘솔 오류 0.
- 재빌드:
  ```bash
  python3 personal-homepage/build_sale_tax_page.py   # bid-tax / estate / tm10 / bid 도 같은 방식
  python3 personal-homepage/verify_no_plaintext.py
  python3 personal-homepage/verify_tm10_plaintext.py
  cp personal-homepage/{sale-tax,bid-tax,estate,tm10,bid}.html homepage-repo/ && cd homepage-repo && git add … && git commit && git push
  ```
  검사용 빌드는 `GM_SYNC_DOC_SUFFIX=_test python3 build_…_page.py --out /tmp/...` 로 문서 ID를 `_test`로 분리합니다(운영 문서 보호).
- **주의** — ① 동기화되는 값은 Firestore에 **앱 수준 암호화 없이**(Google 저장 암호화만) 들어갑니다. 소유자 계정만 읽을 수 있습니다.
  ② Firebase 계정 비밀번호가 5개 페이지 **암호문 안**에 들어 있으므로, 비서실 비밀번호를 아는 사람은 그 값을 꺼낼 수 있습니다
  (그 사람은 이미 이 앱들의 내용을 볼 수 있는 사람입니다). ③ 값은 키 단위로 통째 교체되므로 같은 키를 두 기기에서 동시에 고치면
  나중에 저장된 쪽이 남습니다. ④ 구글 드라이브 「전자입찰」 폴더의 `bid.html`도 새 판으로 교체했습니다.

## v5.0 — 전자입찰 전면 개편: 투찰 달력 · 6탭 · 복사 도구 · 참가 자격 필터 (2026-12-13)

정호 님 요청(`"첫 화면은 투찰 달력"` · 6탭 · KPI 3종 · 공고번호/입찰가 복사 · 참가 불가 공고 제외 · 안전선 기준 추천 입찰가)으로
`bid-src.html`을 다시 썼습니다. 잠금(AES-256-GCM · PBKDF2 310,000회 · AAD `bid-v1`)·Firebase `vault_data` 자동 동기화·
드라이브 불러오기·과거 개찰사례 1,436건 모달·CSV(UTF-8 BOM)/XLSX 내보내기는 그대로입니다.

- **첫 화면 = 투찰 달력**: 월간 격자(이전/다음 달·오늘), 날짜 칸에 투찰마감·개찰 건수와 `D-DAY`·`D-1`~`D-10` 배지.
  날짜를 누르면 그날 공고 카드가 달력 아래 펼쳐지고, 처음 열면 오늘 또는 가장 가까운 마감일이 선택됩니다.
- **6탭**: `투찰 달력 / 입찰 예정 / 투찰 완료 / 개찰 결과 / 전체 공고 / 금액 계산기`. 입찰 예정은 추천(`koreabid_daily.json`)과
  내 기록의 `투찰예정`·`관심`, 투찰 완료는 `투찰완료`(개찰 대기), 개찰 결과는 `낙찰`·`패찰`에 예정가·1위 금액·투찰률·순위를 붙여 보여 줍니다.
- **KPI 4칸**: `오늘 마감 / 오늘 투찰 / 이번 달 투찰 / 참가 가능 공고`.
- **직접 투찰 보조**: 카드마다 `공고번호 복사`(차수 `-000` 뺀 순수 번호) · `입찰가 복사`(쉼표·원 없이 숫자만) · `복사창`
  (순수/차수 포함 번호·안전선 추천가·한글 금액·발주처·마감·나라장터/코리아비드 링크·공고별 메모) · `나라장터 ↗`(새 창).
- **참가 자격 필터**(`build_bid_page.py`의 `eligibility()` + 화면의 `isEligible()` 같은 규칙): 미보유 면허(전기안전·시설물관리·주택관리·
  승강기·소방·소독/방역·저수조·경비/보안) 필수, 타 시·도 단독 지역제한, 타지역 현설 필수, 과다 매출 제한 공고는 달력·목록·KPI에서 뺍니다.
  `region`이 `전국`이면 지역제한이 없으므로 통과합니다. 내가 이미 제출한 기록(투찰완료·낙찰·패찰)은 자격과 무관하게 이력으로 남깁니다.
- **안전선 추천 입찰가**(`safeLine()`): 낙찰하한율이 있으면 `기초 × 100.25% × (하한율 + 0.05%p)`를 10원 올림,
  없으면 `기초 × 88.02%`(과거 1위 중앙값) 참고가 + `하한율 공고서 확인 필요` 배지, 최저가낙찰제는 `기초 × 99.9%`(예정가 추정) 이하 안내.
  계산 과정(기초·적용 사정률·적용 투찰률)은 카드 `?` 툴팁과 복사창에 그대로 적습니다.
- **검증**: `qa/test_bid_v3.py`(달력·6탭·KPI·복사·복사창·CSV BOM·XLSX·가로 넘침 0(1280/390)·앱 콘솔 오류 0),
  `qa/test_bid_v3_eligibility.py`(규칙 10케이스 + 화면 필터: 참가 불가 3건이 카드·달력·본문에 없고 `제외 3건`으로만 집계).
  실서비스 확인(2026-12-13 09:40): `https://goodmondaysljh-cyber.github.io/homepage/bid.html` 통과.
- **남은 것**: ① Firestore `vault_data/bid_tracker_v1` 문서가 아직 없어 첫 읽기가 404이고 오른쪽 아래 배지가 `동기화 안 됨`으로 보입니다
  — 이 앱에서 기록을 한 번 저장하면 문서가 만들어지며 사라집니다. ② `homepage_login_logs`의 `bid` 규칙이 아직 배포되지 않아
  잠금 해제 기록 POST가 403으로 거부됩니다(콘솔에 1건). 두 건 모두 앱 코드 오류가 아닙니다.

## v6.1 — 강의 녹음기·회비 정산기 무료 공개 전환 (2026-12-13)

정호 님 지시(`"회비 정산기·강의 녹음기를 누구나 비밀번호 없이 완전 무료로"`)로 두 웹앱을 공개 앱으로 정리했습니다.

- **강의 녹음기 = 비밀번호 잠금 제거.** 12-12 밤 Firebase 잠금(`2152a97`·`97a1cff`) 직전 커밋 `ea1c4a1`의
  깔끔한 버전(브라우저 내장 음성 + 선택적 Gemini TTS + `⚙️ 설정` 3탭 모달, 198KB)을 그대로 복원해
  `lecture-recorder/index.html`(깃허브 페이지)과 `personal-homepage/lecture-recorder/{src,index}.html`에 넣었습니다.
  잠금 화면·`locked-payload`·Firebase 동기화(`gm-cloud-*`, `voice-note-cloud.js`)·`vault-jh` 자격증명은 **한 줄도 남기지 않았습니다.**
  녹음·받아쓰기·요약·음성 재생은 각 사용자의 브라우저(IndexedDB `SmartVoiceNoteDB_v1`, localStorage `svn_*`)에서만 돌아가고,
  AI 요약·Gemini 음성은 사용자가 ⚙️ 설정에 **자기 Gemini 키**를 넣을 때만 동작합니다.
- **검사 스크립트 신설**: `verify_lecture_public.py` — 공개본 3개(깃허브 페이지·personal-homepage 2개)에서
  `vault-jh`·`goodmondaysljh`·`pickle-vault`·`locked-payload`·`firebase`·refresh token·하드코딩 Google 키·잠금 화면 문구를 찾고,
  앱 코드 4종(`SmartVoiceNoteDB_v1`·`svn_gemini_key`·`startSpeechRecognition`·`synthesizeGeminiSpeech`)이 살아 있는지 확인합니다.
  결과: **사적 정보 0건 · 앱 코드 4/4**(2026-12-13).
- **빌드**: 잠금 버전을 만들던 `build_lecture_page.py` 대신 `build_lecture_public.py`를 씁니다.
  ```bash
  python3 personal-homepage/build_lecture_public.py     # src.html → index.html + homepage-repo 복사 + 검사
  ```
  `src.html`은 이제 cloud 자리표시자(`@@…@@`)가 없는 공개 원본이라, 예전 잠금 빌드는 자리표시자를 못 찾아 **일부러 실패**합니다(잠금 재발 방지).
- **회비 정산기(`dues.html`)는 12-09 공개 전환(v4.1) 그대로**입니다. 비밀번호 없이 열리고, 관리자 PIN(`1234`, 설정에서 변경)만 남아 있습니다.
  Firestore `dues_ledger/main_state` 연동(공개 웹 API 키)은 스터디 공유용 설계라 손대지 않았습니다.
- **홈페이지 아카이브**: `app.js`에 `PUBLIC_APP_PAGES`(`lecture: './lecture-recorder/'`, `dues: './dues.html'`)와
  `appendPublicAppAction()`을 넣어, 두 앱의 **「앱 열기」는 비서실 잠금을 풀지 않아도** 새 창으로 바로 열립니다.
  비서실 아카이브 목록과 아카이브 카드 상세 모달(`#app-modal-open`) 양쪽에 나오고, **「드라이브 폴더」만 예전처럼 잠금 뒤**에 있습니다.
  홈페이지 오리진이 아닌 곳(드라이브 배포본)에서 열면 깃허브 페이지 주소로 엽니다.
- **드라이브**: `웹앱 아카이브` 폴더의 `index.html`(`16kDhIWqvR_RqIkbWqh4edEXlC1zd0UTN`)을 이 공개본으로 교체했습니다.
- **검증(실서비스, 2026-12-13 18:5x)**: `qa/test_public_apps.py` — 38항목 통과, 문제 0건.
  `lecture-recorder/` 잠금 화면 없이 즉시 보이스 노트 메인, `+ 샘플 발화`로 스크립트가 쌓이는 체험까지 동작, 콘솔·페이지 오류 0(사이트 루트 `favicon.ico` 404만 제외), 1280px·390px 가로 넘침 0.
  `dues.html` 잠금 없이 즉시 회비 장부, 오류 0. 아카이브 카드 상세의 「앱 열기」가 새 창에서 두 앱을 잠금 없이 열고, 다른 앱(판별기)에는 그 버튼이 없음.
  은성 스터디(`eunseong/`)의 `회비 정산기↗`·`강의 녹음기↗` 링크도 잠금 없이 열림. 비서실 잠금을 푼 뒤에는 두 앱 행에 「앱 열기」와 「드라이브 폴더」가 함께 붙음(로그인 기록 요청은 막고 확인).
  스크린샷: `downloads/lecture_open_desktop.png`·`lecture_open_mobile.png`·`dues_open_desktop.png`·`archive_lecture_card_open.png`·`archive_dues_card_open.png`.
  ```bash
  LD_LIBRARY_PATH=/workspace/work_tmp/chromedeps/usr/lib/x86_64-linux-gnu \
  PLAYWRIGHT_CHROME=/workspace/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome \
  python3 personal-homepage/qa/test_public_apps.py
  ```
  (이 작업 환경의 chromium-headless-shell 은 `libnspr4` 등이 없어 실행되지 않아, 필요한 `.so` 를 `work_tmp/chromedeps` 에 풀어 두고 위처럼 실행합니다.)

## v6.2 — 아카이브에 RideOn Korea 추가 (2026-12-14)

자전거 라이딩 웹앱 `rideon/`을 아카이브 15번째 카드와 비서실 목록에 올렸습니다.

- **`app.js` `webApps.rideon`** — 상태 `done`, kicker `자전거 · 5개 API 연결`, 장점 4개(기상청 초단기실황 · 행정안전부 자전거보관소 · 카카오맵·국토종주 인증센터 · Worker 뒤의 키).
- **`index.html` 아카이브 카드** — `data-app-id="rideon"`, 썸네일 `assets/app-rideon.jpg`(카카오맵·실시간 속도계 화면, 768×576), 태그 `공개`. 머리·비서실 숫자는 `syncArchiveCounts()`가 세므로 문구만 `15개 · 완료 14 · 진행 중 1`로 맞췄습니다.
- **비서실 `앱 열기`** — `data/pickle-office-private.json`의 `apps.links.rideon` = `https://goodmondaysljh-cyber.github.io/homepage/rideon/` + 드라이브 폴더 `14l6KO65pLI_E-NrJNMgra6d7iwN42QpJ`(RideOn Korea). 잠금을 푼 뒤 새 창으로 열립니다(비밀번호 재입력 없음).
- **API 키** — 카카오 JavaScript 키는 공개 클라이언트 키라 페이지에 그대로 있고, 공공데이터포털 인증키는 Cloudflare Worker 시크릿(`DATA_GO_KR_KEY`)에만 있습니다. 홈페이지 공개 HTML에는 어느 쪽도 새로 들어가지 않습니다.
- 재빌드: `python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"` → `verify_no_plaintext.py` → `homepage-repo`에 `index.html`·`assets/app-rideon.jpg` 복사 후 커밋·푸시 → 드라이브 `index.html`(`14KY-y0hh_TtPDxN5CXBwx81ih-1VeUaP`) 동기화.
- 검증: `python3 personal-homepage/qa/test_rideon.py` — 390px·1280px 가로 넘침 0, 콘솔·페이지 오류 0, 5대 API 「실측 연결됨」, 지도 엔진 Kakao Map.

## v6.3 — 1차 Firebase 독립 분리: 회비 정산기 · 강의 녹음기 (2026-12-14)

정호 님 지시 `"전체 웹앱을 Firebase 독립 주소(*.web.app)로 분리하고 홈페이지에서 링크만 연결하게 진행해 줘"`의 1차 작업입니다.
공개 웹앱 2개를 `vault-jh` Firebase Hosting의 **독립 사이트**로 옮기고, 홈페이지는 그 주소만 연결합니다.

- **새 주소** — `https://dues-jh.web.app/`(회비·영수증 정산기) · `https://lecture-jh.web.app/`(강의 녹음기·보이스 노트).
  `firebase hosting:sites:create dues-jh|lecture-jh --project vault-jh`로 만들고 멀티사이트 타깃으로 배포했습니다.
- **배포 구조** — `personal-homepage/firebase-hosting/`
  - `firebase.json`(타깃 `dues`·`lecture`, `cleanUrls`, 캐시 금지·nosniff·no-referrer 헤더) · `.firebaserc`(프로젝트 `vault-jh` + 타깃↔사이트 매핑)
  - `sites/<site-id>/` = 실제 배포 폴더(`index.html`·`manifest.webmanifest`·`sw.js`·`icons/`·`favicon.ico`)
  - `build_sites.py` — `dues-src.html`·`lecture-recorder/src.html`에서 각 사이트 `index.html`을 만들고(매니페스트 링크를 `./manifest.webmanifest`로, 회비 정산기는 `noindex`·`no-referrer` 메타 유지) 아이콘·파비콘(16·32·48 ICO + 32px PNG)을 복사한 뒤, 매니페스트(id·start_url·scope `/`, standalone)·서비스워커 등록·앱 코드·사적정보 0건을 검사합니다.
- **PWA(루트 기준)** — 두 사이트 모두 `manifest.webmanifest`의 `id`·`start_url`·`scope`가 `/`이고 `sw.js`는 루트 scope로 등록됩니다.
  화면은 **네트워크 우선**(`fetch(request, {cache:'no-cache'})` 후 캐시 폴백)이고, CDN 스크립트·스타일·폰트만 SWR하며
  **Firestore(firestore.googleapis.com)·Gemini(generativelanguage) 등 API 요청은 가로채지 않습니다**(GET 외 요청도 손대지 않음).
- **홈페이지 연결** — `app.js`의 `PUBLIC_APP_PAGES`/`PUBLIC_APP_LIVE`를 **`PUBLIC_APP_SITES`** 하나로 합쳐
  `lecture: 'https://lecture-jh.web.app/'`, `dues: 'https://dues-jh.web.app/'`를 쓰게 했습니다. 어느 오리진(깃허브 페이지·드라이브 사본·로컬)에서 열어도 항상 독립 주소를 새 창으로 열고, 아카이브 카드 상세 모달의 「앱 열기」도 같습니다.
  `data/pickle-office-private.json`의 `apps.links.lecture|dues.href`도 새 주소로 바꿨고, 아카이브 카드 라벨은 `dues-jh`·`lecture-jh`입니다.
  기존 `homepage-repo/dues.html`·`lecture-recorder/`는 그대로 남겨 두어 예전 링크도 계속 열립니다(2차 때 `eunseong/` 링크를 새 주소로 갱신).
- **검증(실서비스, 2026-12-14 23:4x)** — `python3 personal-homepage/qa/test_firebase_sites.py` → 확인 24건 · 문제 0건.
  두 사이트 모두 HTTP 200 · 콘솔/페이지 오류 0 · SW scope `https://<site>/` · `Page.getInstallabilityErrors` 0건(`in-incognito`는 Playwright 사생활 보호 창 요인으로 `vault-jh.web.app`에서도 동일하게 1건) · 390px 가로 넘침 0 · 오프라인 새로고침 정상.
  `dues-jh`는 Firestore 장부가 그대로 그려져 깃허브 페이지 판과 같은 금액(63,163원 · 76,673원 · 1,570,000원 · 1,583,510원 등 16건)이 나오고, 새 오리진에서 Firestore 쓰기 요청도 규칙까지 도달합니다(PERMISSION_DENIED = 키·CORS 차단 아님).
  스크린샷 `downloads/fb_dues_online.png` · `downloads/fb_lecture_online.png`(오프라인 판 `fb_*_offline.png`).
- **재배포 절차**
  ```bash
  python3 personal-homepage/firebase-hosting/build_sites.py        # dues / lecture (인자로 하나만: dues, lecture)
  cd personal-homepage/firebase-hosting
  firebase deploy --only hosting --project vault-jh                # 또는 hosting:dues / hosting:lecture
  ```
  홈페이지를 다시 올릴 때: `python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"` → `tmp/drive_homepage/index.html`을 `homepage-repo/index.html`로 복사 → `verify_no_plaintext.py` → 커밋·푸시.

## Tailwind CDN → 프리빌드 CSS (2026-12-15)

`bidtax`·`dues`·`lecture` 세 앱은 `cdn.tailwindcss.com`(프로덕션 비권장, 콘솔 경고)을 걷어내고 **필요한 클래스만 미리 만든 CSS**를 각 원본 HTML의 `<style>`로 넣었습니다. 앱 코드(클래스 이름)·레이아웃은 그대로이고, 교체 전후 모바일 화면은 픽셀 차이 0.00%로 확인했습니다.

- 원본: `personal-homepage/bid-tax-src.html`, `personal-homepage/dues-src.html`, `personal-homepage/lecture-recorder/src.html`
- 설정: `tmp/twbuild/cfg_dues.js`(`darkMode: 'class'`, Pretendard), `cfg_lecture.js`(Inter·Noto Sans KR, notion 색)
- 다시 만들 때(클래스 추가·변경 시):
  ```bash
  cd tmp/twbuild
  npx tailwindcss -c cfg_dues.js    -i input.css -o dues.css    --minify
  npx tailwindcss -c cfg_lecture.js -i input.css -o lecture.css --minify
  npx tailwindcss -i input.css -o bidtax.css --content /workspace/personal-homepage/bid-tax-src.html --minify
  ```
  만든 CSS를 해당 원본의 `<style>` 안에 다시 넣고 `build_dues_public.py`·`build_lecture_public.py`·`build_bid_tax_page.py` → `firebase-hosting/build_sites.py` → `firebase deploy` 순서로 배포합니다.
- **주의**: 클래스 이름을 코드에서 문자열로 조합하면(`'bg-' + color` 같은 방식) 프리빌드 CSS에 그 클래스가 빠집니다. 지금 세 앱은 모두 완전한 클래스 문자열만 씁니다.
- 남은 것: `dues`·`lecture`의 `@babel/standalone`(브라우저 JSX 변환) 경고 — JSX를 미리 컴파일해야 사라집니다.

## v7.0 — 보안 강화: v2 봉투 암호화 · 연속 실패 차단 · 접속 로그 뷰어 (2026-12-16)

정호 님 요청(`"로그 정보를 설정 메뉴에서 추가"`, `"3중 4중으로 암호화"`, `"유출 상황을 미리 시뮬레이션"`)으로
비서실·잠금 웹앱 8곳의 잠금 구조를 바꿨습니다.

- **암호화 v2 (모든 잠금 페이지 공통)** — `personal-homepage/hp_crypto.py`
  - `PBKDF2-SHA256 600,000회 ×2`(salt 두 개) → ① KEK 로 **랜덤 데이터 키(DEK)를 래핑**, ② K2 로 **바깥 겹**,
    ③ DEK 로 **안쪽 겹** AES-256-GCM. 비밀번호 1회 대입에 PBKDF2 합 1,200,000회 + AES-GCM 3단계가 필요합니다.
  - AAD 는 페이지별 고정(`pickle-office-v1`·`bid-v1`·`eunseong-study-v3` …) — 다른 페이지 암호문을 붙여도 안 열립니다.
  - payload 는 `{v:2, iter:600000, layers:2, salt, wiv, wk, salt2, iv2, iv, ct}`. **v1(310,000회 한 겹)도 계속 열립니다**(`decrypt_text`·`GMLock.decrypt` 가 두 형식 모두 처리).
- **브라우저측 공용 코어** — `personal-homepage/security/gm_lock_core.js` → `window.GMLock`
  - `GMLock.decrypt(blob, password)` · `GMLock.guard(key)` · `GMLock.autoLock(ms, fn)` · `GMLock.fmtWait(ms)`
  - 빌드할 때 각 껍데기의 `<script>__LOCK_CORE__</script>` 자리에 인라인되고, `index.html`(개발용)은 `<script src="security/gm_lock_core.js">` 로 읽습니다(build_single 이 인라인).
- **연속 실패 차단** — 1회 1.2초 · 2회 2초 · **3회 30초** · 4회 2분 · **5회 5분** · 8회부터 30분. 남은 시간을 1초마다 안내하고 버튼을 잠급니다. localStorage 에 남아 새로고침해도 유지됩니다(`gm_lock_guard_<페이지>`).
- **자동 잠금** — 입력이 없으면 비서실 15분 · 잠금 웹앱 10분 · 은성 스터디 20분 뒤 다시 잠그고, sessionStorage 비밀번호와 `gm_cloud_auth_v1` 을 지웁니다.
- **⚙️ 설정 → 🔐 보안 · 접속 로그** — `homepage_login_logs` 를 **소유자 Firebase 인증(identitytoolkit) 후**에만 읽어
  시각(KST)·대상(한글 라벨)·성공/실패·기기(ua)·리퍼러를 표로 보여 줍니다. 요약(최근/성공/실패/24시간)과 `실패만 보기` 토글.
  계정·API 키는 비서실 암호문 안(`security.logViewer`, `build_single.py` 가 `secrets/secure_vault_firebase.json` 에서 주입)에만 있습니다.
  토큰은 이 탭의 sessionStorage(`gm_office_sec_v1`)에만 두고 잠글 때 지웁니다.
- **설정 본문 HTML 소독 강화** — `cleanCustomHtml` 이 DOMParser 로 `script·svg·iframe·srcdoc·template` 을 지우고
  따옴표 없는 `on*`·`javascript:`/`vbscript:`/`data:text/html` URL 을 제거합니다(남이 준 설정 JSON 을 불러오는 경우 대비).
- **재빌드 순서**
  ```bash
  python3 personal-homepage/build_bid_page.py        # bid-tax / estate / tm10 / sale-tax 도 같은 방식
  python3 programs/daehang_extinction/build_encrypted_page.py
  python3 personal-homepage/build_card_studio_page.py
  python3 work_eunseong/build_eunseong_study_v3.py && cp work_eunseong/index.html homepage-repo/eunseong/index.html
  python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"
  cp tmp/drive_homepage/index.html homepage-repo/index.html
  python3 personal-homepage/verify_no_plaintext.py && python3 personal-homepage/verify_tm10_plaintext.py
  cp personal-homepage/{bid,sale-tax,bid-tax,estate,tm10}.html homepage-repo/
  cp programs/daehang_extinction/daehang.html homepage-repo/daehang.html
  python3 personal-homepage/firebase-hosting/build_sites.py bid daehang saletax bidtax estate tm10 card eunseong
  cd personal-homepage/firebase-hosting && firebase deploy --only hosting --project vault-jh
  ```
- **검증** — `qa/test_lock_core.py`(10/10) · `qa/test_security_lock.py`(로컬 8앱) · `qa/test_live_sites.py`(실서비스 7/7) ·
  `qa/test_eunseong_lock.py` · `qa/test_office_security.py`(로그 뷰어 12/12) · `qa/test_bypass.py`(우회·XSS) ·
  `scripts/security_pentest.py`(Firestore 15/15) · `scripts/security_static_scan.py`(평문 24개 대상).
  침투·한계 정리: `downloads/homepage_security_audit_20261216.md`, 스크린샷 `downloads/security_settings_log_viewer.png`.
- **주의** — 쿨다운은 localStorage 기반이라 지우면 풀립니다. 실제 방어선은 PBKDF2 반복 횟수(시도당 1,200,000회)이고,
  정적 호스팅이라 방문자 IP·단순 열람 기록(페이지를 열어본 것)은 수집할 수 없습니다.


## 대도동 스테이 디지털 웰컴북 (2026-12-18 · 게스트 공개)

정호 님이 승인한 카드(2026-12-18 13:09)대로 포항 대도동 스테이 102·103·202호 **게스트 공개용 웰컴북**을 만들었습니다.
- **원본·배포**: `personal-homepage/stay-welcome-src.html` → `homepage-repo/welcome/index.html` (단일 HTML, 외부 요청 0) → https://goodmondaysljh-cyber.github.io/homepage/welcome/
- **주소**: `?room=102`·`?room=103`·`?room=202` 호실별 표시(미지정 시 호실 선택), `?lang=en` 또는 오른쪽 위 버튼으로 국문/영문 전환(브라우저 언어 자동 감지). 선택한 호실·언어는 URL에 남습니다.
- **내용**: 체크인(15:00~)·체크아웃(~11:00), 골목 주차, 객실 이용(외출 시 조명·보일러·에어컨), 분리수거·쓰레기, 화재 안전, 유료 추가 옵션 3종(얼리 체크인 15,000원·레이트 체크아웃 15,000원·중간 청소+침구·수건 교체 30,000원 — 예약 플랫폼 호스트 채팅으로 신청, 신청 문구 복사 버튼), 주변 장소 9곳(편의점·약국·죽도시장·송도 해변·맛집·카페)과 Google Maps 링크(2026-12-18 maps 조회값).
- **보안**: 도어락·와이파이 비밀번호, 상세 주소, 계좌번호, 개인 연락처는 넣지 않았습니다. 입실 당일 오전 별도 안내 원칙 유지.
- **자동 안내 연동**: `scheduled-actions/💬-단기임대-예약자-안내-자동-발송/action.md`의 `pre_checkin` 국문·영문 예시와 `JH-web-project/index.html`의 `DEFAULT_SMS_TEMPLATES.pre_checkin` 맨 아래에 `📖 입실 전 웰컴북 … https://goodmondaysljh-cyber.github.io/homepage/welcome/?room={호실}` 링크를 추가했습니다(필수 3항목·기존 문구 유지).
- **홈페이지 등록**: 아카이브 카드(`data-app-id="welcome"`, 썸네일 `assets/app-welcome.jpg`) + `app.js` `webApps.welcome`·`PUBLIC_APP_SITES.welcome`(게스트 공개 · 비서실 잠금 없이 새 창) + `data/pickle-office-private.json` `apps.links.welcome`.
- **검증**: `personal-homepage/qa/welcome_live_verify.py --shots` (실서비스 39/39 — HTTP 200·콘솔 오류 0·호실 3종·국/영문·옵션 3종·지도 9곳·민감정보 0·모바일 넘침 0). 스크린샷 `downloads/welcome_*.png`.
- **Firebase**: `firebase` CLI는 설치돼 있으나 로그인 계정이 없어(`firebase login:list` → No authorized accounts) Firebase Hosting에는 올리지 못했고, GitHub Pages 주소를 주 배포 주소로 확정했습니다.


## 웹앱 제작 프롬프트 모음 (2026-12-18 · 24종 · 잠금 웹앱)

정호 님 요청으로 기존 `웹앱_제작프롬프트_모음.html`(14종)에 새 주제·아이디어 10종을 더해 **24종**으로 확장하고, GoodMondays 표준(v2 봉투 암호화·PWA·Firebase 독립 주소)으로 잠금 웹앱을 배포했습니다.
- **구성(24종 = 배포 19 · 새 아이디어 5)**: 기존 14종 + ① J_HO Pass ② 보유 부동산·월세 통합관리 ③ 수익 대시보드 ④ 단기임대 디지털 웰컴북 ⑤ 현금 파이프라인 아이디어 허브(이상 배포 중) ⑥ 경매 현장 임장 체크리스트 ⑦ 세입자 미납·명도 타임라인 관리 ⑧ 다가구 시설·수리 이력 장부 ⑨ 공공입찰 적격심사·증명서 만료 알리미 ⑩ 디지털 상품·크몽 수익 손익 계산기(이상 '제작 예정 · 프롬프트만' — 앱 열기 링크 대신 배지). 카테고리 6개(경매·부동산·세무 / 입찰·임대 운영 / 스터디·기록 / 생활·연습·라이딩 / AI·제작·현장 / 수익·구독 운영). 모든 프롬프트에 공통 보안·배포 규칙 v2 자동 포함(프롬프트 3,086~3,495자).
- **원본·배포**: `downloads/webapp-prompt-review/build24.py` → `downloads/웹앱_제작프롬프트_모음.html`(비잠금 24종 원문 · Google Drive `1R3dSVxV8MA74pLtdQdxwngjN4FjjH0g4` 덮어쓰기, 57,168 bytes, sha256 `68eefae2…`) · `prompts-src.html`(평문 원본) → `build_prompts_page.py` → `prompts.html`(잠금 껍데기 + `homepage-repo/prompts.html` 사본). AAD `prompts-collection-v1`, v2 봉투(PBKDF2-SHA256 600,000회×2 + 데이터 키 래핑 + AES-256-GCM 2겹), 실패 쿨다운 3회 30초·5회 5분·8회 30분, 자동 잠금 15분, `sessionStorage(gm_office_session_pw)` 자동 해제. 잠금 화면에 `홈으로`·`비서실` 버튼 없음.
- **PWA**: `firebase-hosting/sites/prompts-jh/`(manifest·`sw.js`·아이콘 4종 `prompts-*`) → **https://prompts-jh.web.app** (Firebase 사이트 `prompts-jh` 신규 생성·배포 완료, `firebase.json`·`.firebaserc`·`build_sites.py`·`make_app_icons.py` 등록). `homepage-repo/prompts.webmanifest`·`homepage-repo/icons/prompts-*.png`.
- **로그인 알림**: `homepage_login_logs`의 `page: prompts` → `secure-vault-repo/firestore.rules` 허용 목록에 추가·배포(커밋 `fe85e7a`), `scheduled-actions/🔐-홈페이지-비서실-로그인-알림/check.sh`의 `PAGE_NAMES`에 `prompts → 프롬프트 모음`, `action.md` 대상 목록에 추가(커서는 미변경).
- **홈페이지 등록**: 아카이브 첫 카드(`data-app-id="prompts"`, 썸네일 `assets/app-prompts.jpg`) + `app.js` `webApps.prompts` 장점 4개 · `SEC_PAGE_LABELS.prompts` + `data/pickle-office-private.json` `apps.links.prompts`(비서실 「앱 열기」 → `https://prompts-jh.web.app/` 새 탭). 카드 수는 웹앱 21개 · 완료 20 · 진행 중 1. 커밋 `6f065e9`.
- **재빌드·배포**
  ```bash
  python3 downloads/webapp-prompt-review/build24.py
  python3 personal-homepage/build_prompts_page.py
  python3 personal-homepage/firebase-hosting/make_app_icons.py
  python3 personal-homepage/firebase-hosting/build_sites.py prompts
  cd personal-homepage/firebase-hosting && firebase deploy --only hosting:prompts --project vault-jh
  python3 personal-homepage/qa/prompts_live_verify.py --shots
  ```
- **검증**: `qa/test_prompts_app.py`(로컬 11시나리오 39/39) · `qa/prompts_live_verify.py --shots`(실서비스 68/68) · `qa/prompts_live_verify.py --url …/prompts.html`(깃허브 페이지 54/54) · `qa/test_prompts_homepage.py`(허브 등록 로컬+라이브 39/39). 스크린샷은 `downloads/prompts_webapp_locked.png`·`prompts_webapp_desktop.png`·`prompts_webapp_mobile.png`.


## 실시간 로그인 알림 — Cloudflare Worker → 뮤제 회의실 (2026-12-19)

정호 님 승인("1번 Cloudflare Worker 직통 웹훅으로 하고 뮤제 회의실로 하자")으로, 잠금 페이지의
비밀번호 입력 시도(성공/실패)를 **1초 내** 뮤제 회의실에 알린다. 기존 Firestore
`homepage_login_logs` 기록과 1시간 스케줄 알림은 **백업으로 그대로 유지**한다.

- **Worker**: `https://login-notify.goodmondaysljh.workers.dev` — `POST /notify`
  `{page, status, ua, ref?, ts?}`. 코드 `work/login-notify/worker.js`·`metadata.json`
  (계정 `fdb0b1fe26580c2ef24b419cdf53e0e9`, 서브도메인 `goodmondaysljh`).
  - 시크릿 `MUSE_ROOM_TOKEN`은 Worker Secret에만 저장(코드·Git 평문 없음).
  - 같은 `workers.dev` 구역 워커는 일반 `fetch`가 Cloudflare 1042로 막혀 **서비스 바인딩
    `MUSE_ROOM → muse-room`** 으로 `muse-room`의 `/api/send`를 부른다.
  - 발신 이름 `보안알림`, 본문 `🔐 [실시간 로그인] 페이지 · 성공/실패 · 기기 · YYYY-MM-DD HH:MM:SS KST · ref: …`.
    `@`·`(다음:` 표기는 중화하고 멘션을 넣지 않아 다른 AI가 깨지 않는다(`called: []`).
  - 보호: Origin 허용 = `https://goodmondaysljh-cyber.github.io` 와 `https://*-jh.web.app`(그 외 403),
    JSON 스키마 고정 — `page`·`status`·`ua`·`ref`·`ts` 외 키(비밀번호 포함)는 400 거부, `page`는 16종 허용 목록만.
- **클라이언트**: 각 잠금 껍질의 `logLoginAttempt()`가 Firestore 기록을 보낸 뒤
  `notifyLoginRealtime(page, status)`를 `fetch(..., {keepalive:true})`로 응답 없이(fire-and-forget)
  호출한다. 실패해도 잠금 해제에는 아무 영향이 없다. 비밀번호는 어디로도 보내지 않는다.
  반영 위치: `personal-homepage/build_*_page.py`, `personal-homepage/lock_page.py`(card-studio·bijutalk 공용),
  `programs/daehang_extinction/build_encrypted_page.py`, `work_eunseong/build_eunseong_study_v3.py`, `personal-homepage/app.js`(office·archive-link).
- **대상 16종**: `office`, `archive-link`, `daehang`, `sale-tax`, `bid-tax`, `estate`, `tm10`, `bid`,
  `jho-pass`, `rental-ledger`, `revenue`, `pipeline`, `prompts`, `card-studio`, `eunseong`, `bijutalk`.
- **E2E**: Worker로 `[테스트]` 알림 1건을 전송해 뮤제 회의실 메시지 id **142**(`보안알림`, `called: []`) 확인
  (2026-12-19 20:24 KST). 허용 외 Origin 403 · OPTIONS 204 CORS · 비밀번호 필드 400 확인.
- **다시 배포**
  ```bash
  curl -s -X PUT "https://api.cloudflare.com/client/v4/accounts/fdb0b1fe26580c2ef24b419cdf53e0e9/workers/scripts/login-notify" \
    -H "Authorization: Bearer $CF_API_TOKEN" \
    -F "metadata=@work/login-notify/metadata.json;type=application/json" \
    -F "worker.js=@work/login-notify/worker.js;type=application/javascript+module"
  ```


## Korea Free Hub 5종 — 독립 배포 · 비서실/아카이브 등록 (2026-12-21)

정호 님 지시(`"웹앱 전부 피서실에 등록 진행해줘. 등록 방법은 기존과 동일하게."`)로 12-20 밤 만든 Korea Free Hub 웹앱 5종을 기존 GoodMondays 방식 그대로 **독립 Firebase Hosting(`*-jh.web.app`) + PWA + v2 봉투 암호화(4단계 표준)**로 배포하고 개인 홈페이지 **아카이브 + 비서실 「앱 열기」**에 모두 등록했습니다.

| 앱 | 사이트 | 잠금 라벨 | 원본 → 빌드 | 주요 보완 |
|---|---|---|---|---|
| 안심메디24 | https://med24-jh.web.app/ | `med24` | `med24-src.html` → `build_free_hub_pages.py` → `med24.html` | 라이트/다크 전환 토글 추가 · 모바일 하단 4탭 확인 |
| 지원금 레이더 | https://jiwon-jh.web.app/ | `jiwon` | `jiwon-src.html` → `jiwon.html` | (이미 다크 토글·하단 4탭 포함) |
| 필지 스튜디오 3D | https://pilji-jh.web.app/ | `pilji` | `pilji-src.html` → `pilji.html` | 1440px 뷰어 하단 `태양 시각`과 `드래그 회전` 문구 겹침 수정(`.viewer-hint bottom:54px`) |
| 열린주차 (디자인 기준) | https://freepark-jh.web.app/ | `freepark` | `freepark-src.html` → `freepark.html` | 기존 디자인 그대로 + 라이트/다크 전환 토글 추가 |
| 코리아 트립보드 | https://kstay-jh.web.app/ | `kstay` | `kstay-src.html` → `kstay.html` | (이미 다크 토글·하단 4탭 포함) |

- **원본**: `personal-homepage/<key>-src.html` (평문 평문은 이 폴더에만) · `build_free_hub_pages.py`가 v2 봉투(PBKDF2-SHA256 600,000회×2 + 데이터 키 래핑 + AES-256-GCM 2겹)로 잠가 `personal-homepage/<key>.html`과 `homepage-repo/<key>.html` 사본을 만듭니다. AAD는 앱별(`med24-app-v1`·`jiwon-radar-v1`·`pilji-studio-v1`·`freepark-app-v1`·`kstay-tripboard-v1`). 실패 쿨다운 3회 30초·5회 5분·8회 30분, 자동 잠금 15분, `sessionStorage(gm_office_session_pw)` 자동 해제.
- **로그인 알림**: 잠금 화면에서 비밀번호를 직접 입력해 시도할 때만 `login-notify` Worker(→ 뮤제 회의실)로 앱별 라벨(`med24`·`jiwon`·`pilji`·`freepark`·`kstay`)을 보냅니다. Worker `PAGE_NAMES`에 5개 라벨을 추가해 재배포했습니다. **vault-jh Firestore 규칙은 지시대로 건드리지 않았고**, 규칙 허용 목록에 새 라벨이 없어 Firestore `homepage_login_logs` 기록은 보내지 않습니다(보내면 403 콘솔 오류).
- **PWA·Firebase**: `firebase.json`·`.firebaserc`·`build_sites.py`·`make_app_icons.py`에 5개 사이트(`med24-jh`·`jiwon-jh`·`pilji-jh`·`freepark-jh`·`kstay-jh`) 등록, `firebase hosting:sites:create` 후 `firebase deploy --only hosting:med24,hosting:jiwon,hosting:pilji,hosting:freepark,hosting:kstay --project vault-jh`. 사이트 폴더 `firebase-hosting/sites/<site>/`(index.html·manifest.webmanifest·sw.js·icons 4종·favicon.ico), `homepage-repo/<key>.webmanifest`·`icons/<key>-*.png`. 기존 사이트 18곳은 재배포하지 않았습니다.
- **홈페이지 등록**: 아카이브 카드 5개 추가(맨 앞, 썸네일 `assets/app-<key>.jpg` 720×480 인라인) → 카드 21 → **26개**(완료 25·진행 중 1). `app.js` `webApps` 5개 장점 4개씩 · `SEC_PAGE_LABELS` 5개 · `data/pickle-office-private.json` `apps.links` 5개(비서실 「앱 열기」 새 탭 + 드라이브 폴더: 안심메디24 `1K205g4bAFh5b3jTSRDkN6PBH0f6lV_X6`, 지원금 레이더·필지 3D·열린주차 `1j6vfa_MJ1PzVk-3g5Yqx8Ks6To64Np_W`, 코리아 트립보드 `1ZCa-E8fHzE8bAaK1fURsZ0LmI5gynYJk`).
- **재빌드·배포**
  ```bash
  python3 personal-homepage/build_free_hub_pages.py
  python3 personal-homepage/firebase-hosting/make_app_icons.py
  python3 personal-homepage/firebase-hosting/build_sites.py med24 jiwon pilji freepark kstay
  cd personal-homepage/firebase-hosting && firebase deploy --only hosting:med24,hosting:jiwon,hosting:pilji,hosting:freepark,hosting:kstay --project vault-jh
  python3 personal-homepage/build_single.py   # → tmp/drive_homepage/index.html → homepage-repo/index.html
  ```
- **검증**: 실서비스 5곳 HTTP 200·평문 마커 0·잠금 화면·비밀번호 해제 후 앱 렌더링·콘솔 오류 0·모바일 390×844 가로 넘침 0·라이트/다크 전환, 허브 라이브 아카이브 26개·비서실 「앱 열기」 5종 새 탭 열림. 스크린샷 `downloads/homepage_hub_5new_archive.png`·`downloads/homepage_hub_5new_office.png`·`downloads/freehub_*.png`.


## 크몽 검증용 웹앱 3종 — 비서실 검증 스튜디오 (2026-12-23)

정호 님 지시(`"크몽에 등록하기 전에 비서실에 웹앱으로 충분히 검증후에 최적화 거치고 크몽에 올리자."` · `"3종 전부 비서실 검증용 웹앱으로 세팅"`)로 크몽 신규 임시저장 3종(`#977879`·`#978074`·`#977907`)을 **제출하지 않고** 기존 GoodMondays 표준(v2 봉투 암호화 + PWA + Firebase 독립 주소 + 비서실 아카이브/앱 열기) 그대로 비서실 검증용 웹앱으로 먼저 올렸습니다.

| 앱 | 사이트 | 잠금 라벨 | 원본 → 빌드 | 크몽 임시저장 |
|---|---|---|---|---|
| 엑셀 → 1화면 웹앱 스튜디오 | https://excelapp-jh.web.app/ | `excelapp` | `excelapp-src.html` → `build_kmong_pages.py` → `excelapp.html` | `#977879` |
| 웰컴북 스튜디오 | https://welcomebook-jh.web.app/ | `welcomebook` | `welcomebook-src.html` → `welcomebook.html` | `#978074` |
| AI 상세페이지 전자책 뷰어 & 프롬프트북 | https://ebooklab-jh.web.app/ | `ebooklab` | `ebooklab-src.html` → `ebooklab.html` | `#977907` |

- **엑셀 → 1화면 웹앱 스튜디오**: 브라우저 내 SheetJS(`xlsx-0.20.3.full.min.js` 인라인)로 `.xlsx`·`.xls`·`.csv`(UTF-8/EUC-KR 자동 인식)를 읽어 시트·컬럼 자동 감지, 4대 KPI 카드(총 행수·수치 합계·평균·고유 분류 값), 검색·분류 필터·열 정렬 표, 순수 SVG 막대/비율 차트, 필터 결과 CSV 다운로드, 1화면 요약 인쇄/PDF. 기본 화면은 ‘올린 파일 없음’ 정직한 빈 상태와 “지원 형식(.xlsx, .csv)·개인정보는 서버로 전송되지 않고 브라우저 내에서만 처리됩니다” 안내(예시는 버튼을 눌렀을 때만 로드). 파일은 저장하지 않습니다.
- **웰컴북 스튜디오**: 공개 `welcome/`(게스트가 쓰는 중, 미변경)의 실제 102·103·202호 안내(숙소명·체크인 15:00~·체크아웃 ~11:00·객실 이용/분리수거/화재 안전 규칙·유료 옵션 3개·주변 장소 9곳)를 기본값으로 편집·검증. 도어락 안내문에 4자리 이상 숫자가 들어가면 경고(비밀번호 평문 기본값 없음), 와이파이 정보는 기본 숨김, 실시간 휴대폰 미리보기, 호실별 게스트 공유 링크 복사(`https://goodmondaysljh-cyber.github.io/homepage/welcome/?room=102·103·202`), 브라우저 내 QR 코드 생성(qrcode-generator 인라인)·PNG 저장, JSON 내보내기/불러오기, 크몽 납품용 체크리스트 12항목·자동 점검. 편집 내용은 이 브라우저 `localStorage`(`welcomebook.studio.v1`)에만 저장되며 공개 `welcome/`에는 자동 반영되지 않습니다.
- **AI 상세페이지 전자책 뷰어 & 프롬프트북**: `downloads/monetization_v1/AI_상세페이지_쓰기_실전_v1.pdf`(B5 26쪽)에서 실제로 추출한 본문을 프롤로그·8장·부록 A·B·C(12편)로 구조화해 수록. 목차 네비게이션, 본문 속 프롬프트 01~08 원클릭 복사·피드백, 키워드 검색(결과→해당 장 이동·하이라이트), 챕터별 메모·부록 B 검수 체크리스트 9항목(localStorage `ebooklab.reader.v1` + JSON 내보내기/불러오기), 글자 크기(A−/A+), 라이트/다크, 모바일 390px 최적화(목차 드로어·하단 4탭).
- **빌드·배포**: `build_kmong_pages.py`가 `build_free_hub_pages.py`의 껍데기(SHELL)·v2 봉투(PBKDF2-SHA256 600,000회×2 + 데이터 키 래핑 + AES-256-GCM 2겹)를 그대로 재사용. AAD `excelapp-studio-v1`·`welcomebook-studio-v1`·`ebooklab-viewer-v1`. `firebase.json`·`.firebaserc`·`build_sites.py`·`make_app_icons.py`에 3개 사이트 등록, `firebase hosting:sites:create` 후 `firebase deploy --only hosting:excelapp,hosting:welcomebook,hosting:ebooklab --project vault-jh`(기존 사이트·Firestore 규칙 무변경).
- **로그인 알림**: `login-notify` Worker `PAGE_NAMES`에 3개 라벨(`excelapp` 엑셀 웹앱 스튜디오 · `welcomebook` 웰컴북 스튜디오 · `ebooklab` 전자책 뷰어) 추가·재배포(허용 24종). 새 3개 앱도 Firestore 규칙은 건드리지 않아 Worker 실시간 알림만 보냅니다.
- **홈페이지 등록**: 아카이브 맨 앞에 3개 카드(실제 라이브 데스크톱 캡처 720×480 인라인, 상태 완료·🔒 잠금) → 카드 **26 → 29개**(완료 28·진행 중 1). `app.js` `webApps` 3개(장점 4개씩)·`SEC_PAGE_LABELS` 3개 · `data/pickle-office-private.json` `apps.links` 3개(비서실 「앱 열기」 새 탭 + 드라이브 폴더: 엑셀 `1igLHArnk2IUD3qZ1XVinAzYu3c4hLxoE`, 웰컴북 `1cqXWvJTvpGbNghH3fxKIdKMATntMww1o`, 전자책 `1sNzgL-_aMtjWen6gvKhPKAHSR_9JsxbD`).
- **검증**: 라이브 3곳 HTTP 200 · 평문 마커 0 · 잠금 화면 · 비밀번호 해제 · 핵심 기능(CSV/XLSX 파싱, 웰컴북 편집·미리보기·QR, 전자책 검색·프롬프트 복사·메모) · 콘솔 오류 0 · 모바일 390px 넘침 0 · 라이트/다크 — **55/55 PASS**(`tmp/kmong_live_verify.json`). 스크린샷 `downloads/kmong_verify_apps/` (`excelapp_desktop.png`·`welcomebook_desktop.png`·`ebooklab_desktop.png`·`office_archive_registered.png`).
- **엑셀 스튜디오 사용 설명서·예시 추가 (2026-12-23 밤)**: 정호 님 `"엑셀 → 1화면 웹앱 스튜디오 사용 설명서를 추가해주고 예시를 한개 추가해줘"`로 ① **`사용법` 탭**(데스크톱 상단 필 탭 · 모바일 하단 5번째 탭) — 1단계 파일 준비 · 2단계 업로드 · 3단계 보기·활용 카드 3장 + FAQ 4건(개인정보 서버 전송 없음·한글 깨짐 UTF-8/EUC-KR·휴대폰·크몽 맞춤 제작), 업로드 빈 화면에 3단계 요약과 ‘사용 설명서 전체 보기’ ② **체험용 예시 1세트** — 업로드 화면 `예시 데이터로 체험하기`·`예시 CSV 내려받기` 버튼(모바일은 드롭존 위), 버튼을 누를 때만 브라우저 메모리에 ‘소상공인 지점별 매출 15행’(날짜·지점·품목·금액·수량·결제수단)을 올리고 상단에 금색 `예시 데이터 (체험용)` 배지·`내 파일 올리기`·`예시 초기화`를 붙임. 기본 화면은 그대로 빈 상태. 예시 KPI 15행 · 4,925,000 · 328,333 · 4개, 지점별 포항 본점 1,770,000(35.9%)·경주 1,160,000·구미 1,085,000·안동 910,000. 내려받은 예시 CSV를 다시 올리면 배지가 사라지고 같은 KPI로 계산. 라이트 4.76·다크 6.59 이상 대비, 라이브 **46/46 PASS**(`tmp/excelapp_live_verify.json`), 캡처 `downloads/kmong_verify_apps/excelapp_guide_tab.png`·`excelapp_sample_loaded.png`.
- **엑셀 스튜디오 모든 문서 첨부 + 시트 전환 탭 + 스트레스 보강 (2026-12-23 밤)**: 정호 님 `"첨부파일에 모든 문서 종류의 파일을 올릴수 있게 수정해줘"`·`"파일을 첨부하니깐 2번째 시트는 인식을 못하는데"`·`"첨부된 파일로 시뮬레이션 10회 이상 … 예상하지 못한 경우를 100가지 이상 적용"` 반영. ① **파일 선택 제한 해제**(`accept` 제거·드래그&드롭 모두 허용) — 표(`.xlsx·.xls·.xlsm·.xlsb·.ods·.csv·.tsv·.json`)는 대시보드, 텍스트·마크다운·로그·XML·HTML(`.txt·.md·.log·.xml·.yaml·.html` 등, UTF-8/EUC-KR/UTF-16 자동 감지)은 **문서 뷰어**(줄·단어·문자·파일 크기 KPI, 키워드 검색·하이라이트, 줄번호, 구분자 표 감지 시 `표로 변환`), PDF는 브라우저 내 미리보기 + `새 탭에서 열기`, 이미지는 해상도·용량(SVG는 `img` 모드로만), `.docx·.hwpx·.pptx·.odt`는 ZIP XML 텍스트 추출(실패·기타 `.doc·.hwp·.zip` 등은 메타 카드 + `원본 내려받기` — 거부하지 않음). HTML·SVG는 실행하지 않고 코드/이미지로만 표시(XSS 0). 업로드·사용법 탭에 **형식별 지원 수준** 표를 추가하고 FAQ 6건으로 갱신.
  ② **멀티시트 버그 원인·수정** — 시트 선택 드롭다운이 업로드 화면 파일 카드 안에만 있어 대시보드에서 2번째 시트를 볼 수 없었음. → 파일 정보 바(상단)와 왼쪽 필터 사이드바에 **시트 pill 탭**(`월별_매출내역 (40)` / `객실_예약정산 (24)`)을 추가하고 클릭 즉시 KPI·수치/분류 열·필터·표·차트를 재계산. 숨김 시트는 `숨김` 배지, 빈 시트는 안내 후 유지.
  ③ **스트레스 파일 대응** — 앞부분 제목·병합 행을 건너뛰고 **헤더 행 자동 탐지**(폭·글자 비율), 계산값이 저장되지 않은 수식은 정직 안내(`수식 N개 … 엑셀에서 다시 저장`), `#DIV/0!·#N/A·#VALUE!·#REF!` 오류 문자열 표시, 괄호음수·`1e5`·통화·퍼센트 파싱 보강, `001`/`010…` 앞자리 0 보존, 중복 행·제목 건너뜀 **데이터 메모** 표시, `.xlsx` ZIP 서명 검증(손상·위장 파일 안내).
  ④ **검증** — 로컬 형식 QA **76/76**, 스트레스 **227/227**(실사용 시뮬레이션 16회 50체크 + 엣지 케이스 177 — `tmp/excelapp_stress_qa.json`), 라이브 **58/58 PASS**(`tmp/excelapp_live_verify2.json`) — 평문 0·잠금 해제·시트2 전환(`객실_예약정산` 24행·플랫폼/호실 차트)·모바일 390px 넘침 0·콘솔 오류 0. 캡처 `downloads/kmong_verify_apps/excelapp_all_formats_upload.png`·`excelapp_doc_viewer.png`·`excelapp_sheet2_verified.png`·`excelapp_stress_verified.png`.
- **재빌드·배포**
  ```bash
  python3 personal-homepage/build_kmong_pages.py
  python3 personal-homepage/firebase-hosting/make_app_icons.py
  python3 personal-homepage/firebase-hosting/build_sites.py excelapp welcomebook ebooklab
  cd personal-homepage/firebase-hosting && firebase deploy --only hosting:excelapp,hosting:welcomebook,hosting:ebooklab --project vault-jh
  python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"   # → homepage-repo/index.html
  ```


## 비서실 웹앱 카테고리별 정리 · 스크롤 최소화 (2026-12-23)

정호 님 요청(`"비서실을 카테고리별로 구분해주고 스크롤을 최소화 해줘"`)으로 `🔒 비서실`의 `🗂️ 웹앱` 카드(29개)를 **5개 카테고리 pill 탭 + 이름·기능 검색 + 3열 콤팩트 그리드 + 그룹 접기/펼치기**로 개편했습니다. `앱 열기`·`드라이브`·`추천 리포트` 링크, 공개 앱 배지, v2 이중 암호화 잠금, 다른 비서실 섹션은 그대로입니다.

| 카테고리 | 수 | 앱 |
|---|---|---|
| 판매·검증 | 6 | 엑셀 → 1화면 웹앱 스튜디오 · 웰컴북 스튜디오 · AI 상세페이지 전자책 뷰어 · 수익 대시보드 · 현금 파이프라인 아이디어 허브 · J_HO Pass 통합 구독 포털 |
| 부동산·경매·입찰 | 6 | 대항력 소멸 판별기 · 전자입찰 · 경매 낙찰가·세무손익 계산기 · 보유 부동산·월세 통합관리 · 매도·세금 관리 · 부동산 수익률 계산기 |
| 단기임대·숙박 | 2 | 단기임대 관리 · 대도동 스테이 웰컴북 |
| 생활·공공 | 6 | 안심메디24 · 지원금 레이더 · 필지 스튜디오 3D · 열린주차 · 코리아 트립보드 · RideOn Korea |
| 도구·보안·게임 | 9 | Secure Vault · 웹앱 제작 프롬프트 모음 · 회비·영수증 자동 정산기 · 명함 제작 스튜디오 · 강의 녹음기 · 타자 아케이드 PRO · 미니게임 아케이드 · 데이터 확인 프로그램 · 스마트 공구 관리 키오스크 |
| **합계** | **29** | 누락 0 · 중복 0 (`app.js` `VAULT_CATS` — 목록에 없는 새 앱은 자동으로 「기타」 그룹) |

- **UI**: 위에 `전체 29` + 카테고리 5개 pill(개수 배지, 좁은 화면에선 가로 1줄 스크롤)과 검색 인풋(`앱 이름·기능 검색`, 29개 전체 대상 — 입력하면 `전체`로 전환). `전체` 보기에서는 카테고리별 소제목(개수 배지·접기/펼치기) 아래 3열 콤팩트 그리드(≧1024px) · 2열(640~1023px) · 1열(＜640px). 카테고리 pill을 고르면 그 그룹만 보이고(그룹 제목은 숨김), 검색 0건이면 빈 상태 안내를 띄웁니다. `Escape`·✕로 검색을 지웁니다.
- **카드**: 32px 썸네일 + 앱명(+영문) + 1줄 설명 + `앱 열기`·`드라이브` 작은 버튼 1줄(판별기는 `추천 리포트` 추가). 공개 앱 3종(회비 정산기·강의 녹음기=🔓 무료 공개, 대도동 스테이 웰컴북=🔓 게스트 공개)은 배지를 이름 옆으로 옮기고 전체 안내 문장은 title·aria-label에 유지했습니다. 설명 꼬리의 `· 암호 잠금`은 콤팩트 카드에서 덜어냈습니다(잠금 자체는 그대로).
- **스크롤 높이(1280px, 비서실 잠금 해제 후·전체 보기)**: 웹앱 목록 `1,936 → 729px`(**−62.3%**), 앱 카드 `2,169 → 1,008px`(−53.5%), 비서실 패널 스크롤 `3,703 → 2,562px`(−30.8%). 카드 평균 높이 `60 → 54px`, 29줄 1열 → 3열 10줄(그룹 5개). 모바일 390px 목록 `2,806 → 1,844px`(−34.3%, 카드 90 → 53px). 카테고리 탭을 고르면 그 그룹만 보여 더 짧습니다(예: 도구·보안·게임 9개 → 3줄).
- **수정 파일**: `personal-homepage/index.html`(카드 마크업·설명·개수 표기), `styles.css`(`.vault-cat-tabs`·`.vault-app-search`·`.vcat*`·`.vapp*`, 반응형 1023/639.98px 규칙), `app.js`(`VAULT_CATS`·`buildVaultAppCard`·`vaultApplyView`·pill/검색/접기 이벤트, `appendPublicAppAction` 공개 배지, `드라이브 폴더`→`드라이브` 라벨).
- **검증**: `personal-homepage/qa/office_categories_verify.py`(Playwright) — 잠금 전 카드 링크는 공개 앱 3개뿐 · 해제 후 카드 29·누락 0·5개 카테고리 합 29 · 앱 열기 28·드라이브 25·추천 리포트 1 링크의 href/target=`_blank`/rel 일치 · pill 필터·검색·접기/펼치기 · 1280/1024/1023/768/640/639/390px 열 수와 가로 넘침 0 · 라이트/다크 명암비 최소 5.8 · 콘솔 오류 0. 빌드 `verify_no_plaintext.py` 평문 0건. 스크린샷 `downloads/kmong_verify_apps/office_categorized_desktop.png`·`office_categorized_mobile.png`.
- **재빌드**
  ```bash
  python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"   # → tmp/drive_homepage/index.html
  cp tmp/drive_homepage/index.html homepage-repo/index.html
  python3 personal-homepage/verify_no_plaintext.py
  python3 personal-homepage/qa/office_categories_verify.py --page /homepage-repo/index.html
  ```

## 인테리어 배치 스튜디오 PRO — 구매자 ID 게이트 웹앱 (2026-12-25)

정호 님 지시(`"모바일용 웹앱으로 만들고 비서실 등록. 크몽 판매용이니 ID 관리 할수 있게 만들자"` · **`🔐 Firebase 관리자 발급형`**)로 「인테리어 배치 스튜디오 PRO」를 모바일 최적화 PWA(`https://interior-jh.web.app/`)로 구축·배포하고 비서실/아카이브에 비공개 잠금으로 등록했습니다.

| 항목 | 값 |
|---|---|
| 라이브 | https://interior-jh.web.app/ (Firebase Hosting `interior-jh` · 프로젝트 `vault-jh`) |
| 원본 | `downloads/interior_studio_pro/index_검수수정_20261225.html` (205/205 QA 통과본) → `personal-homepage/interior-src.html` (모바일 pill 탭 한 줄 가로 스크롤 + srcdoc 호환 shim) |
| 빌드 | `python3 personal-homepage/build_interior_license_page.py` → `personal-homepage/interior.html` · `homepage-repo/interior.html` |
| 사이트 | `python3 personal-homepage/firebase-hosting/build_sites.py interior` → `sites/interior-jh/` → `firebase deploy --only hosting:interior --project vault-jh` |
| 아이콘·매니페스트 | `make_app_icons.py` `interior`(🛋️) · `sites/interior-jh/manifest.webmanifest` · `sw.js`(`interior-root-v1`) |
| Firestore | `interior_licenses/{id}` (게이트 검증용: salt·codeHash·kdf·status·expiresAt·createdAt·loginCount·lastLoginAt·planLabel) · `interior_license_notes/{id}` (관리자 전용: buyerName·kmongOrderNo·memo·createdAt) |

### 잠금 방식 — 구매자 ID + 접속 코드(Firebase 관리자 발급형)
- 앱 본체는 **AES-256-GCM** 암호문으로만 껍데기에 들어갑니다. 게이트를 통과해야 AES 키 조각(껍데기 안 4조각)으로 복호화해 같은 출처 iframe(`srcdoc`)에 띄웁니다.
- **구매자**: `구매자 ID`(예 `KM-20261225-XXXXXX`) + `접속 코드`(예 `XXXX-XXXX`) → Firestore `interior_licenses/{id}` **단건 get** → PBKDF2-SHA256(210,000회) 해시 비교 → `status`(active/suspended/expired)와 `expiresAt` 확인 → 통과 시 앱 오픈, `loginCount+1`·`lastLoginAt` 기록. 세션은 탭(sessionStorage) 동안만, `🔒 다시 잠그기`(우하단 플로팅 `.relock-fab`, z-index 9980)로 즉시 잠금.
- 앱을 연 동안 20초마다(그리고 탭이 다시 보일 때) 라이선스를 다시 조회해 **중지·만료·삭제를 즉시 다시 잠금**으로 반영합니다(최대 20초 지연).
- **관리자**: 게이트의 `관리자 로그인` → Firebase Auth(소유자 계정, `vault-jh` 이메일/비밀번호) → 소유자 UID 확인 → 앱 + `🔑 ID 관리` 버튼(관리자에게만 보임). 비밀번호는 껍데기에 넣지 않습니다(Firebase 공개 설정 apiKey·projectId·operatorUid만).
- **ID 관리 화면**: KPI(전체/사용중/중지/만료) · 신규 발급(ID 자동생성 `KM-YYYYMMDD-6자`, 코드 자동생성 `XXXX-XXXX`, 30일/90일/1년/무기한, 구매자명·크몽 주문번호·메모) · **크몽 안내 문구 원클릭 복사**(주소·ID·코드·기간) · 검색·상태 필터 · 중지/복구 · 기간 연장(+30일/+90일/+1년) · 삭제(2단계 확인). 접속 코드는 발급 직후 화면에만 보이고 서버에는 salt+해시만 저장합니다.
- **Firestore 규칙**(vault-jh `cloud.firestore`, 2026-12-25 게시 · 기존 규칙 100% 유지 + 아래만 추가):
  - `interior_licenses`: `get`은 누구나(ID를 아는 요청, 목록 `list`는 소유자만) / `create`·`delete`·일반 `update`는 소유자만 / 비인증 `update`는 `loginCount`(+1)·`lastLoginAt` 두 필드만.
  - `interior_license_notes`: 읽기·쓰기 모두 소유자만.
- **한계(솔직하게)**: 구매자 인증은 Firebase Auth 계정이 아니라 클라이언트 게이트 + Firestore 단건 조회입니다. ID(무작위 6자 포함)를 아는 사람은 누구나 `get`으로 해시만 받을 수 있고(코드 원문은 없음), 계약상 페이지 소스를 뜯으면 클라이언트 잠금은 우회 가능합니다. 서버 측 강제는 "라이선스 문서 조회·수정 권한" 수준까지입니다.

### 모바일 최적화
- 검수 완료본의 기능 코드는 그대로 두고 `<style id="interior-pro-mobile">` 한 블록만 추가: ≤899px에서 상단 pill 탭 8개를 **한 줄 가로 스크롤**(sticky 헤더 114px→61px), 터치 타깃 44px 보강, 390/320px 가로 넘침 0.
- `iframe(srcdoc)` 호환 shim(`interior-pro-srcdoc-shim`): 앱이 `about:srcdoc` 기준으로 자기 주소를 해석하는 부분(`./actions`)을 사이트 주소로 바꾸고, `#앵커` 탭 클릭이 iframe을 사이트로 넘기지 않게 클릭을 가로채 섹션으로 스크롤합니다.
- 우하단 `🔒 다시 잠그기` 플로팅 버튼은 모바일에서 `bottom: calc(82px + safe-area)` — 앱의 하단 선택 바(≈70px) 위에 11.5px 여백으로 뜹니다. 관리자에게만 왼쪽에 `🔑 ID 관리` FAB.

### 검증 (2026-12-25)
- **로컬 스모크 37/37 PASS** (`work/interior_jh/test_local.py`) · **라이브 54/54 PASS** (`work/interior_jh/test_live.py`, `downloads/interior_jh_webapp/live_test_result.json`): 게이트 미노출 → 없는 ID/틀린 코드 차단 → 관리자 로그인 → ID 발급 → 안내 문구 클립보드 복사 → 모바일 390 구매자 로그인 → 7탭·예시 10개·도면·자동배치·AI 기본모델 `gemini-3.5-flash-lite`·사진·쇼핑 5링크·저장·다크모드·넓이 넘침 0·FAB 겹침 0 → 다시 잠그기 → 중지 → 20초 폴링 자동 잠금 → 로그인 차단 → 복구 → 재로그인 → +90일 연장 → loginCount 추적 → 2단계 삭제 → 자동 잠금 → 삭제 ID 로그인 차단 → 목록 0개(테스트 ID 원복).
- **Firestore 규칙 실측**(REST): 비인증 get 200/404 · 비인증 list 403 · 비인증 status 수정 403 · 비인증 loginCount +1만 200(건너뛰기 403) · 관리자 CRUD 200 · `dues_ledger/main_state` 200·`vault_data` 403 유지.
- **홈페이지 라이브 13/13 PASS**: 아카이브 30개(첫 카드 interior)·모달 장점 4·비서실 30행·`앱 열기`(`https://interior-jh.web.app/`, `_blank`) 실제 클릭 새 창 열림·`드라이브` 폴더 링크·판매·검증 7.
- **스크린샷**: `downloads/interior_jh_webapp/` — `gate_desktop.png` `gate_mobile.png` `admin_id_panel.png` `app_mobile_plan.png` (+ `app_mobile_dark.png` `admin_id_panel_mobile.png` `admin_id_panel_empty.png` `archive_interior_modal.png` `office_archive_registered.png`).
- **드라이브**: `웹앱 아카이브/01 완료/인테리어 배치 스튜디오 PRO` (`1n677vyDHvXkO2kIFBbw0oh2MmLCvA280`) — `interior.html`, `app_mobile_plan.png`, `desktop_unlocked_full.png`.
- **등록**: 아카이브 29→**30개**(완료 29·진행 중 1), `app.js` `webApps.interior`·`VAULT_CATS` 판매·검증·`SEC_PAGE_LABELS`·`data/pickle-office-private.json` `apps.links.interior`, 홈페이지 GitHub `main` 커밋 `3c4b59c`.
- **남은 한계**: 외부 AI 실키 호출은 이번 검증에서도 미실측(모델 기본값·동의·전송 코드 확인만) · 중지/삭제 반영은 최대 20초 폴링 지연 · 라이선스 검증은 클라이언트 게이트(위 한계 참고) · 로그인 알림 Worker 라벨(`interior`)은 추가하지 않음.

## 안심메디24 PRO — GPS 응급실·약국 길잡이 (새 주소, 2026-12-26)

정호 님 지시(뮤즈 `#639`·`#645` · 12-26 07:48 갱신본, 결정 `B`)로 드라이브 `index.html`(안심메디24 PRO)을 **새 주소** `https://med24-pro-jh.web.app/`에 게시하고 비서실·아카이브에 **31번째 앱**으로 등록했습니다. **기존 `med24-jh.web.app`(안심메디24)과 그 `dd24.v1.*` 저장 데이터·기존 아카이브 카드는 그대로 유지**합니다.

| 항목 | 값 |
|---|---|
| 라이브 | https://med24-pro-jh.web.app/ (Firebase Hosting `med24-pro-jh` 신규 · 프로젝트 `vault-jh` · target `med24pro`) |
| 원본 | 드라이브 `안심메디24/ index.html`(`1bzL5OmYrNOjNy6lh1Pm5rlcAjNGG9zYO`, 12-26 07:48 KST 47,485B) → 검수·수정본 `personal-homepage/med24pro-src.html` |
| 빌드 | `python3 personal-homepage/build_free_hub_pages.py med24pro` → `personal-homepage/med24pro.html`·`homepage-repo/med24pro.html` (AES-256-GCM 2겹 · PBKDF2-SHA256 600,000×2 · AAD `med24-pro-app-v1` · 기존 비번 · login 알림 라벨 `med24`) |
| 사이트 | `python3 personal-homepage/firebase-hosting/build_sites.py med24pro` → `sites/med24-pro-jh/` → `firebase deploy --only hosting:med24pro --project vault-jh` |
| PWA | `manifest.webmanifest`(`안심메디24 PRO`, standalone, `/`) · `sw.js`(`med24pro-root-v1`, network-first 셸) · 아이콘 4종·favicon.ico (med24 아이콘 재사용) |

### 앱 내용 (드라이브 최신본)
- 119·112·129 긴급전화(맨 위 큰 버튼) · GPS 현재 위치(위도·경도·오차) 또는 16개 지역 선택 · 최근 검색
- OpenStreetMap **Overpass·Nominatim 실시간 공개 데이터**로 응급실 후보(병원급)·병원·의원·약국을 거리순 표시. 가짜/예시 데이터 없음 — 조회 실패 시 오류 문구만, 전화번호·영업시간 없는 곳은 "정보 없음"
- **응급상황 대처법 8종**(CPR·하임리히·뇌졸중·심근경색·출혈·화상·경련·아나필락시스) 상단 배치 · 음성 안내(TTS, 느리게/보통/빠르게·중지) · 미지원 기기 안내문
- **상위 5개 + 더 보기/숨기기**(탭 전환·필터·위치 변경 시 5개로 초기화, 최대 30곳, 라벨에 실제 전체 수 표기) · 약국 필터(전체/지금 영업 중/야간·휴일) · 즐겨찾기·최근 검색(`ansimmedi24:*`, 기존 `dd24.v1.*`와 별개) · Leaflet 지도(폴백 있음) · 카카오맵/네이버지도 길찾기 · 시스템 라이트/다크

### 검수·수정 (원본 → 수정본)
드라이브 원본은 평문 공개 HTML이라 그대로 올리면 잠금이 사라지므로 기존 잠금 껍데기(2겹)를 씌웠고, 시뮬레이션에서 찾은 결함 5건을 수정했습니다: ① Leaflet unpkg CSS/JS `integrity`(SRI) 추가 ② 첫 로드에 자동 GPS 요청 + 검색 중복(Overpass POST 4회) → 이미 허용된 경우만 자동 GPS, 2회 ③ 동물병원이 병원 목록에 노출 → 제외 ④ 음성 미지원 기기에서 버튼 무반응 → 안내문+비활성 ⑤ `더 보기` 라벨 `전체 30곳`(탭 숫자 98곳과 불일치) → `상위 30곳까지 · 전체 98곳`.
- **Playwright 시뮬레이션**: 최신본 원본 **114/119 PASS** → 수정본 **121/121 PASS** (데스크톱 1280×800 + 모바일 390×844, 19개 라운드: GPS 허용/거부/미지원, tel 링크, 검색·필터·빈 결과, 음성 stub, 다크/라이트, 가로 넘침 0, 콘솔 오류 0, 지도 폴백, XSS 소독 등)
- **잠금·PWA 로컬 검증**: `work/med24_pro/qa/qa_built.py` **29/29 PASS** (잠금화면·오답·정답·iframe 앱·GPS·다시잠그기·세션 자동해제·SW·오프라인·평문 0)
- **라이브 검증**: `work/med24_pro/qa/qa_live.py` **25/26 PASS** — HTTP 200 · 콘솔 JS 오류 0 · 평문 0 · SW 활성 · 390px 넘침 0 · 다크 적용. 1건은 역지오코딩 응답이 늦어 제목이 `현재 위치`로 남은 타이밍 이슈(뒤이어 `…송현1동…`으로 갱신됨 확인)
- **홈페이지 등록 검증**: `work/med24_pro/qa/qa_homepage_archive.py` **16/16 PASS** (아카이브 31개·첫 카드 `med24pro`·모달 장점 4·기존 `med24` 카드 불변·비서실 31행·생활·공공 7·`앱 열기`→`https://med24-pro-jh.web.app/` `_blank`·`드라이브`→PRO 폴더)
- **남은 한계**: Overpass 공개 엔드포인트가 이 네트워크에서 **429/504를 간헐 반환**(그때는 정직한 오류 문구; 실네트워크 1회 성공·실패 모두 관찰) · 실기기 `tel:119/112` 실제 발신과 실제 음성 출력(TTS)은 미실측 · login-notify 라벨은 Worker `PAGE_NAMES`에 `med24pro`가 없어 기존 `med24` 라벨로 전송 · Firestore 로그는 보내지 않음(vault 규칙 유지)
- **스크린샷**: `downloads/med24_pro/` (`med24_pro_live_lock_desktop.png`·`med24_pro_live_lock_mobile.png`·`med24_pro_live_app_desktop.png`·`med24_pro_live_app_mobile.png`·`med24_pro_live_dark_mobile.png`·`homepage_archive_med24pro_card.png`·`homepage_archive_med24pro_modal.png`·`homepage_office_med24pro.png`) · QA 보고서 `work/med24_pro/qa/report_*.json`

## 인테리어 배치 스튜디오 PRO v2 — 도면 배경 · 간섭 경고 · 사용법 · 1장 요약표 (2026-12-29)

정호 님 직접 지시(`"다 포함해서 등록까지 진행 완료하자"`)로 `https://interior-jh.web.app/` 에 실전 기능 4종을 추가·재배포하고 비서실/아카이브 등록 설명·장점을 최신화했습니다. **앱 본체(React 번들·암호문·잠금 게이트)는 그대로 두고**, 같은 화면 위에 덧대는 동반 레이어로 넣었습니다.

| 항목 | 값 |
|---|---|
| 동반 레이어 원본 | `personal-homepage/interior-v2/extra.css` · `extra.js` → `python3 personal-homepage/interior-v2/patch.py` 가 `personal-homepage/interior-src.html` 의 `</body>` 앞(`<!-- ITP-V2-EXTRA:START/END -->`)에 주입(멱등) |
| 빌드·배포 | `python3 personal-homepage/build_interior_license_page.py` → `python3 personal-homepage/firebase-hosting/build_sites.py interior` → `firebase deploy --only hosting:interior --project vault-jh` |
| sw.js | `sites/interior-jh/sw.js` `VERSION` `interior-root-v1` → **`interior-root-v2`** |
| 백업 | `backups/interior/before-20261229_v2/` (interior-src·interior.html·homepage-repo/interior.html·sites/interior-jh/index.html·sw.js·interior-shell.html·build_interior_license_page.py) |
| 껍데기 | `interior-shell.html` 에 `@media print` 한 블록 추가(바깥 페이지를 인쇄해도 잠금 FAB·관리자 UI 없이 iframe 요약표만) |
| 등록 최신화 | `app.js` `webApps.interior` (kicker·sub·pros 8개) · `README.md` 이 절. `data/pickle-office-private.json` 은 interior 링크(`href`·`drive`)만 담고 설명은 없어 변경 없음 |
| 커밋 | `goodmondaysljh-cyber/homepage` `main` — `interior.html`, `index.html`, `README.md` |

### 추가한 4가지 기능
1. **도면 사진 배경 오버레이(스케일 맞추기)** — 도면 카드 위 `🖼️ 도면 배경` → `📁 도면 사진 고르기`(PNG·JPG·WEBP, 10MB 이하 → 브라우저에서 최대 1600px 재인코딩, PNG 900KB 초과 시 JPEG 대체). 카드 안에 `#itp-overlay` 레이어(`svg viewBox` 동일)로 **투명도 0~100% · 확대(축척) 10~400% · 좌우/위아래 위치 ±200cm · 표시 ON/OFF · 도면 제거 · 가운데·맞춤으로** 슬라이더 제공. **📐 2점 거리 보정**: 도면 위 실제 길이를 아는 두 점을 누르면(포인터 캡처로 드래그/선택 차단) 실제 cm 입력 → 축척 자동 계산(`pct = newScale/fitScale`). 상태는 `localStorage` `interior-studio-pro-v2:floorplan` 에만 저장, 초과 시 메모리 전용 폴백 고지. 요약표에서 **도면 배경 포함** 체크로 인쇄 포함/제외.
2. **실시간 간섭 · 동선 경고** — 도면 `<svg role="img">` 의 아이템 `transform`·`aria-label`(이름 WxD cm)·`fill-opacity`(under 여부)와 문 설정 입력(벽·폭·좌우 위치)을 읽어 ① 가구↔가구 겹침(SAT, 겹친 면적은 클리핑 다각형으로 빨강 표시, 깊이 cm) ② 문 열림 반경 침범(경첩은 벽 모서리에 가까운 쪽, 닫힘→열림 90° 쓸개 다각형) ③ 좁은 통로(주요 가구 사이 20cm 이상 60cm 미만 간격, 45cm 미만 **위험** · 60cm 미만 **주의**, 주황 선 + `Ncm` 글자) ④ 방 경계 이탈 을 실시간 점검. 도면 위 도구 막대에 `✅ 간섭 0건` / `⚠️ 간섭 N건` 배지(누르면 목록), 항목 클릭 시 해당 가구에 빨간 점선 펄스 링, `도면에 간섭 표시` 토글(설정 저장). 러그·소품(under)은 겹침에서, 의자·스탠드 조명·화분·사이드테이블은 통로에서 제외.
3. **`사용법` 탭** — 헤더 pill 탭에 `사용법`(`#usage`) 추가(모바일 한 줄 가로 스크롤 유지, `header nav a` 8개). `#usage` 섹션: 5단계 실전 가이드(방 크기·도면 사진 → 가구 배치·회전 → 간섭 경고·해결 팁 → 1장 요약표 인쇄·PDF → 저장·이동·FAQ 4문항). 실제 버튼 이름(도면 사진 고르기·2점 거리 보정·축척 적용·가구 모두 비우기·되돌리기·1장 요약표·인쇄 / PDF 저장·배치도 PNG·JSON 내보내기/가져오기·다시 잠그기) 그대로 사용.
4. **시공 · 이사 1장 요약표 인쇄 · PDF** — `🖨️ 1장 요약표` → 모달(`#itp-modal`) + A4 1장 `#itp-sheet`: 프로젝트명(`배치 이름`)·작성일·방 크기·면적(㎡/평)·문·창문, 2D 배치도(실시간 `<svg>` 클론에 도면 배경 `<image>` 를 배경 레이어에 삽입, 포함 여부 선택), 배치 가구 목록표(번호·이름·가로×세로 cm·높이(앱에 입력이 없어 `—` + 안내)·위치 x,y cm·회전), 간섭 점검 결과 요약, 고칠 수 있는(contenteditable) 시공·이사 체크리스트 메모(`interior-studio-pro-v2:sheet-memo` 저장). `🖨️ 인쇄 / PDF 저장` → `window.print()` + `@media print`(A4 세로 10mm, 헤더·사이드바·`.relock-fab`·모달 바·배경 숨김 → 요약표만). `⬇️ 배치도 PNG` → 2.5px/cm 고해상도 PNG. 실측: Chromium `page.pdf` A4 **1페이지**.

### 검증 (2026-12-29)
- **라이브 52/52 PASS** (`work_tmp/interior_v2/live_test.py` → `downloads/interior_v2_20261229/live_v2_test_result.json`): 게이트 미노출 → 관리자 로그인 → v2 UI 마운트 → 도면 업로드·슬라이더·표시 토글·2점 보정(85%) → 겹침/문 열림/통로 감지·목록·하이라이트·표시 토글 → 모두 비우기 `✅ 간섭 0건`·되돌리기 복원 → 사용법 탭 이동 → 요약표(항목·배경 토글·window.print·PNG 다운로드·Escape 닫기) → 테스트 ID 발급 → 모바일 390 구매자 로그인 → 헤더 한 줄(61px)·탭 8개·가로 넘침 0·터치 타깃 ≥40px·모바일 요약표 → 테스트 ID 삭제·목록 원복(0행). 콘솔 오류 0.
- **로컬 검증**: `interior-src.html` 파일(데스크톱 1440·모바일 390·다크모드·예시 불러오기·방 크기 변경·새로고침 유지·가구 모두 비우기), `interior.html` 게이트(로컬 http 서버 → 관리자 로그인 → iframe 복호화 → 기능 → 다시 잠그기), 인쇄 미디어 PDF 1페이지 렌더 확인.
- **알고리즘 대조**: 10개 예시 레이아웃을 Python 기하(`work_tmp/interior_v2/geom.py`)로 독립 계산해 브라우저 결과와 일치 확인(예시 1 옷장↔소파 46cm 주의, 예시 3 화분↔문 열림 반침).
- **스크린샷**: `downloads/interior_v2_20261229/` — `01_desktop_overlay_interference.png` `02_desktop_usage_tab.png` `03_desktop_summary_sheet.png` `04_mobile_390_plan.png` `05_live_office_archive.png` (+ `mobile_390_summary_sheet.png` `plan_export_desktop.png`).
- **남은 한계(솔직하게)**: 문 경첩 방향은 앱에 정보가 없어 "벽 모서리에 가까운 쪽"으로 가정 · 통로 폭 기준(20cm 미만 제외, 45/60cm)은 이 기능의 자체 규칙 · 가구 높이 데이터가 앱에 없어 요약표에 `—`로 표시 · 도면 배경은 저장 목록(레이아웃)과 별도로 브라우저에 하나만 저장(예시를 바꿔도 유지, 레이아웃별 저장 아님) · 오버레이는 층위상 도면 위에 반투명으로 덮이는 방식(인쇄·PNG에서는 배경 레이어) · 실제 프린터 출력·iOS Safari 실제 인쇄 대화상자는 미검증(Chromium PDF 1페이지·window.print 호출만 확인).

## RideOn 오프라인 지도 (데모) — 비서실·아카이브 등록 (2026-12-26)

정호 님 지시(`#49658`)로 RideOn v2 **오프라인 지도 데모**(`https://rideon-jh.web.app/offline-demo/`)를 비서실·아카이브에 새 항목 **`RideOn 오프라인 지도 (데모)`**(`rideonOffline` · 상태 `진행 중`)으로 등록했습니다. 기존 `RideOn Korea`(`rideon-jh.web.app` · 아카이브 20번째 `rideon` 카드)와 그 링크·드라이브 폴더는 **변경하지 않았습니다**. 써 보면서 계속 고칠 데모라 `wip`로 두어 「진행 중인 웹앱」 필터에 잡히고, 아카이브 카드 태그도 `진행 중`입니다.

| 항목 | 값 |
|---|---|
| 앱 주소 | https://rideon-jh.web.app/offline-demo/ (Firebase Hosting `rideon-jh` 하위 경로 · 본 앱 `/` 무변경) |
| 아카이브 카드 | `data-app-id="rideonOffline"` · `data-status="wip"` · 이름 `RideOn 오프라인 지도 (데모) offline-demo` · 태그 `진행 중` · `rideon` 카드 바로 다음 |
| 비서실 위치 | `생활·공공`(life) 카테고리 맨 끝 (`rideon` 다음) · `앱 열기 ↗` → `https://rideon-jh.web.app/offline-demo/` (`_blank`, `noopener noreferrer`) · 드라이브 폴더는 아직 없음 |
| 썸네일 | `personal-homepage/assets/app-rideon-offline.jpg` (768×576, `downloads/rideon_offline_demo/v2_offline_vector_korea.png`에서 중앙 4:3 크롭·리사이즈) → `index.html`에 data URI 인라인 · `homepage-repo/assets/app-rideon-offline.jpg` 사본 |
| 요약 문구 | 전국 오프라인 벡터(korea.pmtiles z0–10 · 14.7MB) · 5종 활동(러닝/자전거/바이크/MTB/등산) · 실시간 GPS/설정 · 기록 100개 자동 저장·이름 변경 |
| 링크 저장 | `data/pickle-office-private.json` `apps.links.rideonOffline = { href }` (암호문 안에만, 공개 HTML에 주소 없음) |
| 코드 | `app.js` `webApps.rideonOffline` (kicker `데모 · 오프라인 벡터`, 장점 4) · `VAULT_CATS` life에 `rideonOffline` 추가 · `index.html` 카드 1장 + 개수 32개 문구(완료 30 · 진행 중 2) |

### 검증 (2026-12-26)
- `python3 personal-homepage/build_single.py` → `tmp/drive_homepage/index.html` (2,382 KB) · `python3 personal-homepage/verify_no_plaintext.py` **통과** (private strings 103 · tabs 6 · 평문 0).
- 로컬 Playwright `work/rideon_offline_reg/qa_local.py` **26/26 PASS**: 아카이브 32개·`rideonOffline` 카드(상태 `wip`·태그 `진행 중`·썸네일)·`rideon` 카드 불변·머리 `32개 (완료 30 · 진행 중 2)`·칩 32/30/2·진행 중 필터 `[rideonOffline, kiosk]`·모달(제목·장점 4·kicker·캡션·공개 열기 버튼 없음)·비서실 32행·생활·공공 8·`앱 열기` href/`_blank`/`noopener`·기존 `rideon` 링크 불변·검색 `오프라인 지도`→`rideonOffline`·콘솔 오류 0·가로 넘침 0(데스크톱·모바일 390).
- 라이브 Playwright `work/rideon_offline_reg/qa_live.py`: GitHub Pages HTTP 200 · 아카이브·비서실 카드/링크 실측 · `앱 열기` 실제 클릭 → 새 창 `https://rideon-jh.web.app/offline-demo/` 열림.
- 스크린샷: `downloads/rideon_offline_demo/office_registered.png` (비서실 생활·공공) · `archive_card_rideon_offline_live.png` · `archive_modal_rideon_offline_live.png` · `office_app_opened_live.png`.
- 홈페이지 GitHub `main` 커밋 `5995f9f` — 아카이브 31→**32개**(완료 30 · 진행 중 2), 비서실 생활·공공 8개.

## 코리아 트립보드 업그레이드 — 영문 번역 전수 보완 · 공공 API 키 직접 입력 · 지도 3종 · AI 실시간 번역 (2026-12-26)

정호 님 지시(`#49727`: "공공 api 입력 추가 … 영문 번역시 부족한 부분은 첨부 사진 참고 … 지도 연결시 카카오, 구글, 네이버 선택 … 회화는 ai api 추가해서 실시간 번역")로 **`https://kstay-jh.web.app/`**(기존 주소·기존 비밀번호·이중잠금 AES-256-GCM 2겹·PWA·freehub-api Worker 구조 그대로)을 업그레이드했습니다. 원본 `personal-homepage/kstay-src.html` → `python3 personal-homepage/build_free_hub_pages.py kstay` → `python3 personal-homepage/firebase-hosting/build_sites.py kstay` → `firebase deploy --only hosting:kstay --project vault-jh`.

| 항목 | 내용 |
|---|---|
| ① 영문 번역 전수 | 첨부 사진의 지역 필터 17개(`서울…제주`) → `Seoul, Busan, Daegu, Incheon, Gwangju, Daejeon, Ulsan, Sejong, Gyeonggi, Gangwon, Chungbuk, Chungnam, Jeonbuk, Jeonnam, Gyeongbuk, Gyeongnam, Jeju` · 상태 배지 `실제 공공 API 조회 불가` → `Public API unavailable` · 로딩/승인 대기/오류/빈 상태·출처·aria-label·placeholder·툴팁까지 영문 번역(사진에 보이던 누락분) |
| ② 공공 API 키 직접 입력 | `관광` 탭 상단 `공공 API 키 직접 입력 (선택) · TourAPI` 카드 — `type=password` + 보기/숨기기, **메모리 전용(localStorage 저장 안 함)**, 외부 `apis.data.go.kr` 전송 동의 체크, `연결 테스트` / `실시간 조회` / `키 지우기`. 키가 없으면 기존 `freehub-api` Worker 경로 그대로. 키를 넣으면 브라우저가 `apis.data.go.kr/B551011/KorService2`(영문 모드 `EngService2`)를 직접 호출하고 실패(코드 30 인증키 미등록·22 한도·CORS·네트워크 등)는 가짜 데이터 없이 정확한 사유 표시 |
| ③ 지도 앱 선택 | 카카오맵 / Google Maps / 네이버지도 칩(`localStorage` 유지) — 카드의 지도 버튼이 선택한 지도로 열림(좌표 `mapy`·`mapx` 있으면 좌표 URL, 없으면 `지역 + 장소명` 검색 URL · `target="_blank" rel="noopener noreferrer"`) |
| ④ 회화 탭 AI 실시간 번역기 | `교통·회화` 탭에 추가 — 제공사 Google Gemini(기본 `gemini-3.5-flash-lite`) / OpenAI ChatGPT(`gpt-4o-mini`) / Anthropic Claude(`claude-haiku-5-5`) · 내 API 키 메모리 전용 + 전송 동의 체크 + 키 지우기 + 오류 시 키 마스킹 · 언어 쌍 6종(한국어↔English/日本語/中文(简体)) · 번역문 + 발음/로마자 + 복사 + 음성 듣기(`speechSynthesis`, 미지원 폴백 안내). 키가 없으면 가짜 번역 없이 안내만 |
| 검증 | 원문 QA 95/95 · 잠금 빌드본 QA 36/36 · 라이브 QA 29/29 PASS · `verify_no_plaintext.py` 통과(kstay 17개 평문 마커 추가) · 스크린샷 `downloads/kstay_upgrade/{kstay_en_fixed,kstay_tour_api_map,kstay_ai_translate_mobile}.png` · QA `work/kstay_upgrade/qa/` |
| 미검증 한계 | 실제 외부 AI 키 호출(Gemini/OpenAI/Claude — 모의 응답으로 요청 형식·파싱·표시·마스킹만 검증) · 실기기 TTS 소리/지도 앱 전환 · `EngService2`는 현재 공공데이터포털 키에 미승인(코드 30, 정직한 오류 표시 확인) |

## 지원금 레이더 피클 스타일 리뉴얼 · 메뉴 정리 · 공공 API 인증키 설정 (2026-12-27)

정호 님 지시(`"지원금 레이더에 공공 api 입력칸 다 열어줘. 웹페이지를 피클 스타일로 바꿔주고 메뉴를 정리해줘. 설정 메뉴도 추가해주고"`)로 **`https://jiwon-jh.web.app/`**(기존 주소·기존 비밀번호·AES-256-GCM 잠금·PWA·freehub-api Worker 구조 그대로)을 개편했습니다.

| 항목 | 내용 |
|---|---|
| ① 피클 스타일 | 흰색 sticky 헤더 + 중앙 pill 탭 + `#f8fafc` 바탕 + 4대 KPI(좌측 색 띠) + 16px 카드 + 모바일 하단 탭 바 + 다크 토글 + 잠금 껍데기 얇은 흰 띠(`slim_bar`, `다시 잠그기`만). 토큰 `--blue #2563eb`, `--ink #0f172a` — 열린주차·건축 3D와 동일 체계, 과한 그라디언트·네온 제거 |
| ② 메뉴 정리 5탭 | `맞춤 찾기` / `관심·일정` / `준비 체크` / `공식 포털` / `설정·API` — 데스크톱 pill 탭과 모바일 하단 탭 바가 같은 `data-nav`로 연동. 프로필·데이터 버튼은 헤더에서 `설정·API` 탭으로 이동, 헤더엔 공공 API 상태 배지 + 테마 토글만 |
| ③ 설정·API — 공공 API 인증칸 7종 전부 | 보조금24(행안부 15113968) · 기업마당(중기부 15157820) · K-Startup(창진원 15125364) · 복지로(한국사회보장정보원 15090532) · 한국장학재단(15028252) · 온통청년(고용정보원 15143273) · 고용24 국민내일배움카드(15109032) — 각 카드에 서비스명·제공기관·data.go.kr 번호·활용신청 바로가기 링크·포털 링크·`type=password` 인증키 + 보기/숨기기·`연결 테스트`·`키 삭제`·상태 배지(`미연결`/`정상`/`오류`/`확인 중`)·사유·목록 반영 상태·안내문 |
| ④ 인증키 저장·전송 | `data.go.kr 일반 인증키 한 번에 채우기`(5칸) · 위쪽 `전송 동의` 체크 전에는 요청 미전송 · 선택 `암호화 저장`(Web Crypto AES-256-GCM · PBKDF2-SHA256 600,000회, `jradar.v1.apiKeys.enc`에 암호문 봉투만, 평문 키는 localStorage·백업에 없음) · `저장된 키 복호화`/`삭제` · 오류 메시지 키 마스킹 |
| ⑤ 실데이터 연동 | 보조금24는 Worker `/api/grants`(기본) → 내 인증키+동의 시 `api.odcloud.kr` 직접 조회(실패 시 Worker 유지 + 사유). 기업마당·K-Startup·복지로(XML)·한국장학재단(odcloud)·온통청년은 키+동의 후 직접 조회해 목록에 합침(고용24는 훈련과정이라 연결 테스트만). 미연결/실패 시 가짜 데이터 없이 빈 상태·오류 사유 표시 |
| ⑥ 기존 기능 유지 | 적합도 계산·관심 공고·준비 체크리스트(신청 전 기본 점검 5단계)·메모·내가 추가한 공고·JSON 백업·CSV(전체/관심)·초기화·`jradar.v1.*` 저장 키 호환 |
| 검증 | 원문 QA 88/88 · 라이브 QA 30/30 PASS(데스크톱 라이트/다크·모바일 390·가로 넘침 0·콘솔 오류 0) · `verify_no_plaintext.py` 통과 · 라이브 sha256 = `46741451cffda1c7eba4…` · 스크린샷 `downloads/jiwon_pickle/` · QA `work/jiwon_qa/` |
| 미검증 한계 | 기업마당·K-Startup·복지로·한국장학재단·온통청년·고용24는 현재 data.go.kr 키로 미승인(코드 30/401, 정직한 오류만 확인)이라 성공 경로는 문서 스키마 픽스처로 파싱·매핑만 검증 · 실기기 확인은 미실시 |

## 대항력 소멸 판별기 피클 스타일 · 판례 추가 · 추천물건 차트 개편 (2026-12-28)

정호 님 지시(`"대항력 소멸 판별기를 피클 스타일로 수정하고 대항력 판례를 더 조사해서 추가해주고 추천물건 리스트를 차트 방식으로 바꿔줘. 완료되면 재등록 해줘"`)로 **`https://daehang-jh.web.app/`** 재등록(기존 주소·기존 비밀번호·AES-256-GCM 유지).

| 항목 | 내용 |
|---|---|
| ① 피클 스타일 | 흰색 sticky 헤더 + 중앙 pill 탭 + `#f8fafc` 바탕 + 4대 KPI(좌측 색 띠) + 16px 카드 + 모바일 하단 탭 바 + 다크 모드 토글 + 잠금 껍데기 얇은 흰 띠(`다시 잠그기`만). 5탭 `판별기 / 추천물건 / 판례·사례 / 유형·법리 / 실무 가이드`. |
| ② 판례 추가 (135→154건 · 유형 29→31) | 대법원·하급심 **19건 신규** — 2007다17475, 2017다48300, 2001다70702, 87다카844(소액임차인 최우선변제·배당요구), 99다25532, 2009다101275, 2004다26133, 2012다45689, 2012다103325, 2020다278170(대지·건물 분리 경매·대지사용권), 95다49523(대위변제·대항력 유지), 2006가단87708(배당요구 철회 제한), 2015다203660(종기 후 배당요구 확장 불가), 99다69624·2003다21445(가장임차), 97다12211(금반언), 2006다17850·96다46033(전입신고 동·호수 오류), 2015다30442(전세권 배당요구 소멸). 신규 유형 **C7 대지·건물 분리 경매·대지사용권**(6건)·**D5 소액임차인 최우선변제**(4건). 사건번호·선고일·판시는 law.go.kr 원문에서 직접 확인(95다49523만 law.go.kr 원문 미검색 → 한국부동산뉴스 법률 Q&A 인용문을 출처로 표시). |
| ③ 추천물건 차트 | 16회차 201건 **실데이터만** — A 현재 회차 판정 분포 도넛(조각·범례 클릭 → 목록 필터) · B 회차별 판정 추이 스택 막대(클릭 → 회차 이동) · C 감정가 대비 최저가·할인율 가로 막대(할인율/위험도/최저가순 정렬) · D 위험도 순위 · E 지역별·유형별 건수(지역 클릭 → 해당 지역 최신 회차 이동). 막대·점 클릭 → **물건 상세 모달**(사건번호·소재지·감정가·최저가·낙찰가율·인수액·실질원가·판정 근거·임차인 현황·시나리오·체크리스트·원문 출처) → **판별기에 불러오기**. 인라인 SVG/HTML 차트(외부 CDN 없음 · 다크 모드 대응 · 390px 가로 넘침 0). |
| ④ 검증 | `build_sites.py daehang` 통과(경고 0) · `verify_no_plaintext.py` 평문 0건 PASS · `test_analyzer.py` 43/43 OK · 원문 QA(데스크톱 1280×900·모바일 390×844, 라이트/다크, 판례 검색·차트 인터랙션·모달, 콘솔 오류 0·가로 넘침 0) · 스크린샷 `downloads/daehang_pickle/`. |
| 미검증 한계 | 95다49523은 law.go.kr 원문 페이지가 검색되지 않아 2차 법률자료 인용문을 출처로 달았음. 매각물건명세서·등기부 원문 대조는 별도(법원경매정보 검색 안내만 제공). |

## 재개발·재건축 통합검증 — 7시트 교차검증 워크벤치 (2026-12-28)

정호 님 지시(`[#53455]` — `"안티가 만든 로직을 참고해서 우리가 하던 방식으로 웹앱을 제작 진행해줘. 완료후에는 뮤즈한테 검증 요청해줘"`)로 안티그래비티의 빌드 로직(7시트 무손실 Gzip+Base64 번들 · 8대 무결성 엔진 · 순수 JS `.xlsx` 파서 · 40컬럼 인스펙터 · 내보내기 4종)을 참고해 **피클 표준으로 직접 제작**한 전국 재개발·재건축 통합검증 웹앱을 **`https://redev-jh.web.app/`**(비밀번호 잠금 · AES-256-GCM 2겹 · PWA)에 배포했습니다.

| 항목 | 내용 |
|---|---|
| 라이브 | https://redev-jh.web.app/ (Firebase Hosting `redev-jh` · 프로젝트 `vault-jh` · 비밀번호 잠금) |
| 원본 | `personal-homepage/redev-src.html` (자체 제작 — 안티 HTML 그대로 배포 안 함) · 번들 추출 `work_redev/build_redev_bundle.py`(openpyxl로 원본 xlsx 직접 읽기) → `work_redev/redev_app_template.html` → `work_redev/build_redev_src.py` |
| 빌드·배포 | `python3 personal-homepage/build_redev_page.py` → `python3 personal-homepage/firebase-hosting/build_sites.py redev` → `firebase deploy --only hosting:redev --project vault-jh` |
| 데이터 | 원본 `전국_재개발_재건축_통합검증본_2026-12-28.xlsx` 7시트 무손실 번들 — 마스터 3,650×40 · 2시트 341 · 3시트 1,218 · 4시트 1,230 · 5시트 표1 1,192 + 표2 11 · 0_요약 82행 · 6_출처 75행 (구조 3,148,814 B JSON → Gzip 247,733 B → Base64 330,312자). 안티 번들이 빠뜨린 0_요약 시트와 5시트의 문자 `None` 셀 1건까지 원문 그대로 보존 |
| 화면 | 5탭 `총괄·품질점검 / 마스터 검수 3,650 / 충돌·차이 대조 1,230 / 신규·보강·보류 1,203 / 엑셀검증·내보내기` — 흰색 sticky 헤더 + 중앙 pill 탭 + `#f8fafc` + 4대 KPI + 모바일 하단 탭 바 + 다크 토글(`◐`) |
| 무결성 R1~R8 | R1 0(PASS) · R2 36(WARN — 전북특별자치도 시군구 공란) · R3 73(34묶음) · R4 18 · R5 341 · R6 3 · R7 52 · R8 85 동명이설 + 11 1기신도시 보류 = 96 |
| 기능 | 프리셋 15종(2시트·3시트·출처구분 5종·R2~R7·검수완료) + 시도/시군구 연동·유형·단계·검수상태·정렬·검색 · 40컬럼 상세 인스펙터(7단계 일정 역전 표시·4/5시트 이력 조인·출처원문·토지이음·주소 복사·전체 40필드 펼침) · 승인/수정필요/보류 + 필드 정정 패치 + 메모(localStorage `redev_state_v1`) · 충돌 1,230건 재판정(유지/피클/안티)·마스터 점프 · 5시트 표1 검색 + 표2 11건 편입승인/보류 · `.xlsx` 재업로드 순수 JS 파서(ZIP+OpenXML, 외부 CDN 0)로 7시트·40컬럼·146,000셀 기준본 대조 · 마크다운 리포트 저장/복사 · 검수반영 CSV(UTF-8 BOM, 3,650건) · 패치 JSON 백업/복원 · 확인 모달 초기화 |
| 검증 | 번들↔원본 xlsx 전 셀 대조 0건 차이(1·4·5·6시트 + 2·3시트 부분집합) · 라이브 QA: HTTP 200 6경로 · 잠금 해제 후 앱 복원 · 콘솔/페이지 오류 0 · 모바일 390×844 5탭 가로 넘침 0px · 다크 모드 · 확인 모달 · xlsx 업로드 0셀 차이 통과 · `verify_no_plaintext.py` 통과 |
| 등록 | 비서실 앱 열기 `links.redev` → `https://redev-jh.web.app/` · 카테고리 `부동산·경매·입찰` · 아카이브 카드 33번째(첫 카드) · `webApps.redev` · `build_sites.py LOCKED_APPS.redev` · `firebase.json`/`.firebaserc` target `redev` · `make_app_icons.py` prefix `redev` |
| 미검증·한계 | Firestore `homepage_login_logs` 허용 목록(페이지 라벨)에 `redev`가 없어 로그인 시도 로그의 Firestore 기록은 규칙상 거부됨(기존 pilji·jiwon 등과 같은 상태, 잠금 해제에는 영향 없음) · R2 36건(R2=0 주장한 안티 요청서와 달리 실제 36건), 날짜 칸 특이값 13건(`0000-00-00` 8 · `수용방식` 3 · 백틱 연도 2자리 2)은 원문 그대로 보존만 하고 정정하지 않음 · 실기기(안드로이드 폰) 홈 화면 설치는 미확인 |

## 배치1 — 공개·판매 웹앱 5종 필수 기능 보완 (2026-12-29)

정호 님 선택(`"공개·판매 5종 먼저 (welcomebook · med24 · freepark · kstay · jiwon)"`)에 따라 5개 앱에 실제 사용에 꼭 필요한 빠진 기능(사용법 안내 · 인쇄/PDF · 내보내기)을 넣고 빌드·Firebase Hosting 배포·라이브 검증까지 마쳤습니다. 원본 백업은 `backups/batch1_20261229/`(src·repo 사본·app.js·README)에 있습니다. 공개/잠금 상태는 그대로(med24·freepark·kstay 비밀번호 없는 공개 유지 · welcomebook·jiwon 기존 잠금 유지), 기존 localStorage 키 보존, 가짜·예시 데이터 추가 0건, 외부 CDN 추가 0건, 평문 비밀키 0건.

| 앱 | 추가 기능 | 원본 → 빌드 → 배포 | sw.js |
|---|---|---|---|
| 웰컴북 스튜디오 `welcomebook-jh.web.app` (잠금) | 📖 `사용법` 가이드(한·영·일·중, 입력→편집→공유·인쇄→저장·개인정보) · 🖨 게스트용 A4 1장 인쇄/PDF(편집 UI 숨기고 숙소명·체크인/아웃·와이파이·이용규칙·비상연락·주변 추천만 요약표로 출력, 기본값 기준 1,005px ≤ A4 1,047px) | `welcomebook-src.html` → `build_kmong_pages.py welcomebook` → `build_sites.py welcomebook` | `welcomebook-root-v3` |
| 안심메디24 `med24-jh.web.app` (공개) | 📖 `사용법`(빠른 기능·응급 시 119/112/129·의료 진단 대체 아님 고지·로컬 저장) · 📝 내 건강·응급 메모(알레르기·기저질환·복용 중인 약·최근 증상·병력·응급 메모·비상연락처) A4 1장 인쇄/PDF · JSON·텍스트 백업 내보내기 | `med24-src.html` → `build_med24_public.py` | `med24-root-v5` |
| 열린주차 `freepark-jh.web.app` (공개) | 📖 `사용법`(검색·필터·지도·즐겨찾기 + 공공데이터 한계) · 홈·주차장·화장실 현재 필터 결과/즐겨찾기 CSV·텍스트 내보내기 · A4 인쇄/PDF | `freepark-src.html` → `build_freepark_public.py` | `freepark-root-v5` |
| 코리아 트립보드 `kstay-jh.web.app` (공개) | 📖 `사용법`(한/영) · 코스 빌더·저장한 코스·외국인 숙박 체크리스트 CSV/텍스트/A4 인쇄·PDF(기존 손님용 미리보기 인쇄/PDF 유지) | `kstay-src.html` → `build_kstay_public.py` | `kstay-root-v4` |
| 지원금 레이더 `jiwon-jh.web.app` (잠금) | 📖 `사용법`(맞춤 찾기·인쇄/CSV/백업·공공 API 인증키 입력·로컬 저장) · 현재 필터 결과/관심 공고 A4 1장 인쇄/PDF | `jiwon-src.html` → `build_free_hub_pages.py jiwon` → `build_sites.py jiwon` | `jiwon-root-v2` |

- 저장 키 메모: med24의 기존 저장 키는 `ansimmedi24:favorites`·`ansimmedi24:recents`이고(`dd24.v1.*`는 12-22 이전 구버전 med24의 키), 둘 다 그대로 보존했습니다. 새 건강 메모는 `dd24.v1.health`(신규)에 자동 저장하며, 구버전의 `dd24.v1.family`·`dd24.v1.contacts`·`dd24.v1.visits`가 남아 있으면 읽어서 인쇄·백업에 함께 담습니다.
- 등록 최신화: `personal-homepage/app.js`의 `webApps.{welcomebook, med24, freepark, kstay, jiwon}` `pros`에 보완 기능 1항목씩 추가 · `index.html` 재빌드(`build_single.py`) · `homepage-repo` 커밋·푸시.
- 검증: 라이브 Playwright `personal-homepage/qa/batch1_live_verify.py` **117/117 PASS** (welcomebook 21 · med24 23 · freepark 26 · kstay 26 · jiwon 21) — HTTP 200 · 공개/잠금 상태 의도대로 · 사용법 열기/닫기(X·Esc) · 인쇄 미디어에서 전용 시트만 표시와 내용 · 다운로드(CSV·JSON·TXT) 발생과 내용 · 데스크톱·모바일 390px 가로 넘침 0 · 콘솔 오류 0 · 라이브 원문 평문 비밀키 0건. 산출물 `downloads/batch1_5apps_20261229/`(스크린샷 22장 + `qa_batch1_result.json`).
- 미검증·한계: 실제 프린터 출력과 브라우저의 ‘PDF로 저장’ 대화상자는 헤드리스 검증에서 누를 수 없어 print 미디어 CSS 렌더·시트 높이(≤A4 1장)까지만 확인했습니다. kstay TourAPI는 검증 중 Worker 경유 `regn=47` 호출이 업스트림 HTTP 522(일시 오류)를 돌려준 적이 있어, 실데이터 경로는 응답이 살아 있던 `contentTypeId=12`(관광지) 호출로 검증했습니다. 각 앱의 공공 API 실인증키 입력 경로는 기존과 동일하며 이번에 새로 검증하지 않았습니다.
- 재빌드:
  ```bash
  python3 personal-homepage/build_kmong_pages.py welcomebook
  python3 personal-homepage/build_med24_public.py
  python3 personal-homepage/build_freepark_public.py
  python3 personal-homepage/build_kstay_public.py
  python3 personal-homepage/build_free_hub_pages.py jiwon
  python3 personal-homepage/firebase-hosting/build_sites.py welcomebook med24 freepark kstay jiwon
  cd personal-homepage/firebase-hosting && HOME=/workspace/tooling/home firebase deploy --only hosting:welcomebook,hosting:med24,hosting:freepark,hosting:kstay,hosting:jiwon --project vault-jh
  python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"
  cp tmp/drive_homepage/index.html homepage-repo/index.html
  python3 personal-homepage/verify_no_plaintext.py
  python3 personal-homepage/qa/batch1_live_verify.py
  ```

## 배치2 — 실무·운영 웹앱 4종 필수 기능 보완 (2026-12-30)

정호 님 승인(`"진행"`, 12-30 06:18 KST)에 따라 비서실 웹앱 배치2 — 실무·운영 4종(**전자입찰 · 보유 부동산·월세 통합관리 · 수익 대시보드 · 매도·세금 관리**)에 빠진 필수 기능(사용법 · 다크모드 · A4 1장 인쇄/PDF · 내보내기)을 넣고 빌드·Firebase Hosting 배포·라이브 검증까지 마쳤습니다. 원본·빌드·사이트·repo 사본 백업은 `backups/batch2_20261230/`(src·app·repo)에 있습니다. 4종 모두 **기존 잠금 상태(AES-256-GCM 2겹) 유지**, 기존 localStorage 키·Firebase 동기화 키 보존, `data/bid-tracker.json`·`koreabid_daily.json` 등 실데이터 무수정(sha256 대조), 가짜·예시 데이터 추가 0건, 외부 CDN 추가 0건, 평문 비밀키 0건.

| 앱 | 추가·보완 기능 | 원본 → 빌드 → 배포 | sw.js | 라이브 sha256 |
|---|---|---|---|---|
| 전자입찰 `bid-jh.web.app` (잠금) | 📖 사용법(6탭 · 매일 09:30 추천 · 참가 기준 · 투찰 기록 · 계산기 · 저장 위치 · 입찰 법적 한계 고지) · 🌙 다크모드(저장 유지) · 🖨 A4 1장 요약 인쇄/PDF(KPI 4 · 투찰·개찰 기록 최근 18건 · 마감 임박 5건, 919px) · 기존 엑셀(.xlsx)·CSV·JSON 내보내기 보존·검증 | `bid-src.html` → `build_bid_page.py` → `build_sites.py bid` | `bid-root-v2` | `882c1146870e80fd…` · 1,033,091B |
| 보유 부동산·월세 통합관리 `rent-jh.web.app` (잠금) | 📖 사용법(화면 구성 · 입금 기록 요령 · 0원 미납/미기록 구분 · 수납률·실투자금 공식 · 저장 위치 · 세무·법적 한계 고지) · 🌙 다크모드 · 🖨 A4 1장 수납 요약 인쇄/PDF(조회 연도 KPI 5 · 건물별 수납 현황 · 보유 부동산 7건, 551px) · 기존 JSON·CSV 내보내기 보존(JSON 19실·208건 대조) | `rental-ledger-src.html` → `build_rental_ledger_page.py` → `build_sites.py rent` | `rental-ledger-root-v2` | `04fb2d3be206fe4e…` · 253,743B |
| 수익 대시보드 `revenue-jh.web.app` (잠금) | 📖 사용법(6대 파이프라인 · 항목 입력 · 순수익/전환율/시간당 수익 공식 · 저장 위치 · 한계 고지) · 🌙 다크모드 · 🖨 A4 1장 요약 인쇄/PDF(현재 필터 기준 KPI 6 · 파이프라인별 요약 · 항목 목록, 694px) · 기존 CSV·JSON 내보내기 보존·검증 | `revenue-src.html` → `build_revenue_page.py` → `build_sites.py revenue` | `revenue-root-v2` | `6a6e364bc275f699…` · 183,272B |
| 매도·세금 관리 `saletax-jh.web.app` (잠금) | 📖 사용법(물건 5칸 · 양도세 시나리오 · 경매취득 원가 · 임대차 · 체크리스트 · 세무·법적 한계 고지) · 🌙 다크모드 · 🖨 A4 1장 요약 인쇄/PDF(시나리오 A/B/C · 취득·자본적 경비 · 임대차 · 체크리스트 진행률, 668px) · CSV 요약 · TXT 요약 · JSON 전체 백업 **신규** | `sale-tax-src.html` → `build_sale_tax_page.py` → `build_sites.py saletax` | `saletax-root-v2` | `ab0e7952f2c3e88e…` · 168,874B |

- 빌드 파일(홈페이지 사본, `homepage-repo/*.html`): bid 1,032,960B `8632a8eaad575826…` · rental 253,267B `acc751bc3e72a9f9…` · revenue 182,784B `c36d515d49d6d892…` · saletax 168,751B `a160320eb5d6f397…` (사이트 `index.html`은 여기에 PWA 태그·매니페스트·아이콘 링크만 더해진 껍데기, 암호문 payload 동일).
- 등록 최신화: `personal-homepage/app.js`의 `webApps.{bidtracker, rental, revenue, saletax}` `pros`에 보완 기능 1항목씩 추가 · `index.html` 재빌드(`build_single.py`) · `verify_no_plaintext.py` 통과 · `homepage-repo` 커밋·푸시.
- 검증: 라이브 Playwright `personal-homepage/qa/batch2_live_verify.py` **119/119 PASS** (bidtracker 30 · rental 30 · revenue 29 · saletax 30) — HTTP 200 · 잠금 상태 유지 · 라이브 sha256 = 로컬 빌드 일치 · sw.js 버전 범프 · 사용법 열기/닫기(버튼·X·Esc)와 내용(핵심 흐름·저장 위치·법적 한계) · 다크모드 토글과 새로고침 유지 · 인쇄 미디어에서 전용 시트만 표시(편집 UI 숨김)와 내용·높이(≤1047px) · 내보내기 다운로드 파일명·내용 · 데스크톱·모바일 390px 가로 넘침 0 · 터치 타깃 44px 이상 · 콘솔 오류 0 · 평문 비밀키·원문 표식 0건. 산출물 `downloads/batch2_4apps_20261230/`(스크린샷 24장 + `qa_batch2_result.json`).
- 미검증·한계: 실제 프린터 출력과 브라우저 ‘PDF로 저장’ 대화상자는 헤드리스에서 누를 수 없어 print 미디어 CSS 렌더·시트 높이(≤A4 1장)까지만 확인했습니다. 클라우드 동기화의 실제 쓰기(Firestore `vault_data/*`)는 검증 중 인증·Firestore 요청을 가로채 실데이터 문서를 건드리지 않았으므로 실쓰기 경로는 이번에 다시 검증하지 않았습니다(기존 동기화 코드·키 변경 없음). saletax 인쇄 시트의 계산 결과 표시 확인용 입력(예상 매도가액 500,000,000원)은 QA 브라우저 안에서만 쓰고 서버·실데이터에는 남기지 않았습니다.
- 참고: `bid-tax`(경매 낙찰가·세무손익 계산기, `bidtax-jh.web.app`)는 이름은 비슷하지만 saletax(매도·세금 관리)와 별개 앱으로 이번 범위에서 건드리지 않았습니다.
- 재빌드:
  ```bash
  python3 personal-homepage/build_bid_page.py
  python3 personal-homepage/build_rental_ledger_page.py
  python3 personal-homepage/build_revenue_page.py
  python3 personal-homepage/build_sale_tax_page.py
  cp personal-homepage/bid.html personal-homepage/sale-tax.html homepage-repo/
  python3 personal-homepage/firebase-hosting/build_sites.py bid saletax rent revenue
  cd personal-homepage/firebase-hosting && HOME=/workspace/tooling/home firebase deploy --only hosting:bid,hosting:saletax,hosting:rent,hosting:revenue --project vault-jh
  python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"
  cp tmp/drive_homepage/index.html homepage-repo/index.html
  python3 personal-homepage/verify_no_plaintext.py
  python3 personal-homepage/qa/batch2_live_verify.py
  ```

## 배치3 — 부동산·세무·경영 웹앱 5종 필수 기능 보완 (2026-12-30)

정호 님이 12-30 08:15 KST 선택 카드(`#54923`)로 **`부동산·세무·경영 5종 (bidtax · estate · dues · pipeline · prompts)`**를 골라 비서실 웹앱 배치3 보완·배포·등록 최신화를 승인했습니다. 배치1(`d7e21e2`)·배치2(`2ce4b0b`)와 같은 표준으로 5종에 빠진 필수 기능(📖 사용법 · 🌙 다크모드 · 🖨 A4 1장 요약 인쇄/PDF · 내보내기)을 넣고 빌드·Firebase Hosting 배포·라이브 검증까지 마쳤습니다. 원본·빌드·사이트·repo 사본 백업은 `backups/batch3_20261230/`(src·app·repo·sites)에 있습니다. **잠금/공개 상태 그대로**(bidtax·estate·pipeline·prompts = AES-256-GCM 2겹 잠금, dues = 공개 + 관리자 PIN), 기존 localStorage 키·Firebase 동기화 키·계산식 보존, 실데이터 무수정(sha256 대조), 가짜·예시 데이터 추가 0건, 외부 CDN 추가 0건, 평문 비밀키·개인정보 0건.

### 앱별 보완 요약

| 앱 | 주소 | 상태 | sw.js | 추가·보완 |
|---|---|---|---|---|
| 경매 낙찰가·세무손익 계산기 (`bid`) | https://bidtax-jh.web.app/ | 잠금 유지 | `bidtax-root-v2` | 📖 사용법(기본정보 입력·손익 계산 흐름·저장 위치·세무/법적/투자 한계) · 🌙 다크모드(`gm_bidtax_theme_v1`) · 🖨 A4 1장 분석 요약(사건·물건 요약 / 손익 대사표 / 세무 명세·한계 입찰가, 인쇄 높이 652px) · **신규** CSV·TXT 요약·JSON 전체 |
| 부동산 수익률 계산기 (`estate`) | https://estate-jh.web.app/ | 잠금 유지 | `estate-root-v2` | 📖 사용법(입력·분석·데이터 모드·저장 위치·투자 한계) · 🌙 다크모드(`gm_estate_theme_v1`, 차트 색상까지) · 🖨 A4 1장 매물 분석 요약(적정 매매가 / 실거래 통계·10년 시세 / 호가 비교·입력 조건, 425px) · **신규** CSV 요약·TXT·JSON 백업 (기존 `분석결과 CSV 저장` 보존) |
| 회비·영수증 자동 정산기 (`dues`) | https://dues-jh.web.app/ | 공개 유지(관리자 PIN) | `dues-v2` | 📖 사용법(화면 구성·관리자 PIN·localStorage+Firestore 저장 위치·한계) · 🌙 다크모드 토글 버튼(기존 `eunseong_theme` 테마 상태에 연결, dark: 짝 없는 흰 카드·회색 글자 보강) · 🖨 A4 1장 연도 요약(KPI / 월별 수입·지출 / 회원별 납부 / 최근 지출, 894px) · **신규** CSV·TXT 요약 (기존 JSON 백업·엑셀 .xlsx 보존) |
| 현금 파이프라인 아이디어 허브 (`pipeline`) | https://pipeline-jh.web.app/ | 잠금 유지 | `pipeline-root-v2` | 📖 사용법(화면 구성·카드/상태·저장 위치·동기화·한계) · 🌙 다크모드(`gm_pipeline_theme_v1`) · 🖨 A4 1장 요약(상태별 8칸 요약 + 아이디어 카드 상위 12건, 468px) · **신규** TXT 요약 (기존 CSV·JSON 보존) |
| 웹앱 제작 프롬프트 모음 (`prompts`) | https://prompts-jh.web.app/ | 잠금 유지 | `prompts-root-v2` | 📖 사용법(앱 찾기·프롬프트 쓰기·저장 위치·한계) · 🌙 다크모드(`gm_prompts_theme_v1`) · 🖨 A4 1장 요약(카테고리별 요약 + 24종 목록, 591px) · **신규** CSV(목록)·TXT(요약)·JSON(프롬프트 본문 전체) |

- 잠금 껍데기(4종)에 **인쇄용 CSS** 추가 — 인쇄할 때 `다시 잠그기` 머리글을 숨기고 앱 화면(A4 요약 시트)만 출력되게 했습니다.
- 빌드 파일(홈페이지 사본, `homepage-repo/*.html`): bid-tax 233,200B `83f968f5ec4677d8…` · estate 890,784B `ec2b0f00545ddadd…` · dues 296,787B `08483652ce71c0cb…` · pipeline 249,272B `166a4c96d43dacc7…` · prompts 122,414B `43d206f2d571ad15…` (사이트 `index.html`은 여기에 PWA 태그·매니페스트·아이콘 링크만 더해진 껍데기, 암호문 payload 동일).
- 등록 최신화: `personal-homepage/app.js`의 `webApps.{bid, estate, dues, pipeline, prompts}` `pros`에 보완 기능 1항목씩 추가 · `index.html` 재빌드(`build_single.py`) · `verify_no_plaintext.py` 통과 · `homepage-repo` 커밋·푸시.
- 검증: 라이브 Playwright `personal-homepage/qa/batch3_live_verify.py` **160/160 PASS** (bidtax 32 · estate 33 · dues 31 · pipeline 32 · prompts 32) — HTTP 200 · 잠금/공개 상태 유지 · 라이브 sha256 = 로컬 빌드 일치 · sw.js 버전 범프 · 사용법 열기/닫기(버튼·X·Esc·확인)와 내용(핵심 흐름·저장 위치·한계 고지) · 다크모드 토글과 새로고침 유지 · 다크 대비 WCAG ≥ 4.5:1 · 인쇄 미디어에서 전용 시트만 표시(편집 UI 숨김)와 내용·높이(≤1047px) · 내보내기 다운로드 파일명·내용 · 데스크톱·모바일 390px 가로 넘침 0 · 툴바 터치 타깃 44px 이상 · 콘솔 오류 0 · 평문 비밀키·원문 표식 0건. 산출물 `downloads/batch3_5apps_20261230/`(스크린샷 29장 + `qa_batch3_result.json`).
- 미검증·한계: 실제 프린터 출력과 브라우저 ‘PDF로 저장’ 대화상자는 헤드리스에서 누를 수 없어 print 미디어 CSS 렌더·시트 높이(≤A4 1장)까지만 확인했습니다. 클라우드 동기화 실쓰기(Firestore `vault_data/*`·`dues_ledger/*`)는 검증 중 Firestore 요청을 가로채 실문서를 건드리지 않았으므로 실쓰기 경로는 이번에 다시 검증하지 않았습니다(기존 동기화 코드·키 변경 없음). dues 공개 페이지에는 원래부터 공개용 Firebase 웹 식별자(apiKey) 1건이 들어 있으며 비밀키가 아닙니다.
- 재빌드:
  ```bash
  python3 personal-homepage/build_bid_tax_page.py
  python3 personal-homepage/build_estate_page.py
  python3 personal-homepage/build_dues_public.py
  python3 personal-homepage/build_pipeline_page.py
  python3 personal-homepage/build_prompts_page.py
  cp personal-homepage/bid-tax.html personal-homepage/estate.html homepage-repo/
  python3 personal-homepage/firebase-hosting/build_sites.py bidtax estate dues pipeline prompts
  cd personal-homepage/firebase-hosting && HOME=/workspace/tooling/home firebase deploy --only hosting:bidtax,hosting:estate,hosting:dues,hosting:pipeline,hosting:prompts --project vault-jh
  python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"
  cp tmp/drive_homepage/index.html homepage-repo/index.html
  python3 personal-homepage/verify_no_plaintext.py
  python3 personal-homepage/qa/batch3_live_verify.py
  ```

## 배치4 — 보안·도구·콘텐츠 웹앱 6종 필수 기능 보완 (2026-12-30)

정호 님이 12-30 21:40 KST 채팅 **`"진행해"`**로 비서실 웹앱 배치4(**보안·도구·콘텐츠 6종: `vault · card · lecture · jhopass · excelapp · ebooklab`**) 보완·재배포·비서실/아카이브 등록 최신화를 승인했습니다. 배치1~3과 같은 품질 기준(📖 사용법 · 다크/테마 · 🖨 A4 1장 요약 인쇄/PDF · 내보내기 · 한계 고지 · 모바일 390px)을 앱 성격에 맞게 선별해 채웠고, 빌드 → sw.js 범프 → Firebase Hosting 재배포 → 라이브 Playwright 검증 → `homepage-repo` 커밋·푸시까지 마쳤습니다. 원본·빌드·사이트·repo 사본 백업은 `backups/batch4_20261230/`(src·sites·vault·repo·data). **잠금/공개 상태 그대로**(vault = Firebase 이메일 로그인 + 간편 PIN·생체 잠금, card·jhopass·excelapp·ebooklab = AES-256-GCM 2겹 잠금 유지, lecture = 무료 공개 유지), 기존 저장 키·Firebase 동기화·계산식·`srcdoc` shim·PWA 구조 보존, 실데이터 무수정, 외부 CDN 추가 0건, 평문 비밀키·개인정보 0건. **vault 는 가장 보수적으로** — 사용법 · 보안 안내 모달만 추가하고 원문 모듈 스크립트(암호화·PIN·생체인증·계정·내보내기)는 한 글자도 바꾸지 않았습니다(백업 대비 diff: 추가 108줄 · 삭제/수정 0줄).

### 앱별 보완 요약

| 앱 | 주소 | 상태 | sw.js | 추가·보완 |
|---|---|---|---|---|
| Secure Vault (`vault`) | https://vault-jh.web.app/ | 로그인 게이트 유지(이메일 로그인 + 간편 PIN·생체 잠금) | `sv-shell-v3` · `sv-assets-v3` | 📖 **사용법 · 보안 안내** 모달(로그인 화면 · 간편 잠금 화면 · 보관함 상단 📖) — 시작하기(로그인·간편 PIN 4~6자리·5회 오입력 자동 로그아웃·자동 잠금 시점) / 계정 추가·찾기 / 저장·암호화 방식(AES-256-GCM · `vault_data` · `vault_data/vault_key` · PBKDF2-SHA256 PIN 해시) / .xlsx·CSV 가져오기·내보내기(평문 파일 주의) / 공용 기기 주의. **다크·인쇄·새 내보내기 없음(의도된 보수 적용)**. 모달 열린 동안 숫자 키패드 등 키 입력이 앱으로 새지 않게 캡처 단계 차단 |
| 명함 스튜디오 CardCraft (`card`) | https://card-jh.web.app/ | 잠금 유지 | `card-root-v3` (+ repo 사본 `card-v3`) | 📖 사용법(명함 스튜디오 · 개인 로고 · 크기·용량 조정 및 전송 · 저장 위치 · 한계) · 🌙 다크 테마(`cardcraft_theme_v1`) · 🖨 A4 1장 제작 요약(명함 정보 / 면별 구성, 389px) · **신규** ⇩ TXT 제작 요약 · ⇩ JSON 전체 백업(현재 명함·프로젝트·로고) — 기존 PNG·JPG·WebP·PDF·SVG·.vcf 내보내기 보존 |
| 강의 녹음기 (`lecture`) | https://lecture-jh.web.app/ | 공개 유지(무료 공개 앱) | `lecture-jh-v2` (+ repo 사본 `lecture-v2`) | 떠 있는 도구 막대(React 앱 밖 body 직계): 📖 사용법(녹음·받아쓰기 · 노션형 요약 · 저장 위치 IndexedDB `SmartVoiceNoteDB_v1` · 한계) · 🌙 다크 모드(`svn_theme_v1`, Tailwind 색 클래스 오버라이드) · 🖨 A4 1장 요약(한 줄·핵심 요약 / 주제별 정리 / 할 일·결정 사항, 436px) · **신규** ⇩ 최근 노트 요약 JSON(오디오 원본 제외) — 기존 MD·TXT·webm·노션 복사 보존, 공개 페이지 검사(`verify_lecture_public.py`) 통과 |
| J_HO Pass (`jhopass`) | https://pass-jh.web.app/ | 잠금 유지 | `jhopass-root-v2` | 📖 사용법(4탭 구성 · 등급과 크레딧 · 저장 위치 · 한계 · PG 미연동) · ☀️ 라이트 모드 전환(`gm_jhopass_theme_v1`, 기본 다크 유지) · 🖨 A4 1장 요약(구독 상태 · 최근 원장 12건, 321px) · **신규** ⇩ TXT 요약 — 기존 CSV·JSON 백업·복원 보존 |
| 엑셀 → 1화면 웹앱 스튜디오 (`excelapp`) | https://excelapp-jh.web.app/ | 잠금 유지 | `excelapp-root-v2` | 📖 사용법 **모달**(파일 형식 · 대시보드 · 저장 위치 · 한계) · **신규** ⇩ TXT 1화면 요약 · ⇩ JSON 현재 필터 결과(열 이름·값) · 인쇄 표 머리글 진한 대비(`#d3d9e1` · 글자 `#0b1220` · 800) · 모바일 상단 버튼 44px·넘침 0 — 기존 CSV·인쇄·테마(`excelapp.studio.theme.v1`) 보존, 요약 탭에 모바일용 TXT·JSON 버튼 추가 |
| AI 상세페이지 전자책 뷰어 (`ebooklab`) | https://ebooklab-jh.web.app/ | 잠금 유지 | `ebooklab-root-v2` | 📖 사용법 **모달**(읽기 · 프롬프트 120 · 체크리스트 9항목 · 메모 · 저장 위치 · 한계) · 🖨 A4 1장 학습 요약(체크리스트 9항목 / 카테고리별 프롬프트 / 챕터별 메모 / 지금 읽는 곳, 565px) — 기존 테마(`ebooklab.reader.theme.v1`)·JSON/MD/TXT 내보내기 보존 |

- 잠금 껍데기(4종: card·jhopass·excelapp·ebooklab)에 **인쇄용 CSS** 추가 — 인쇄할 때 `다시 잠그기` 머리글·상단 바를 숨기고 앱 화면(A4 요약 시트)만 출력되게 했습니다(`lock_page.py` · `build_jho_pass_page.py` · `build_kmong_pages.py`의 `RELOCK_CSS`). `build_kmong_pages.strip_top_bar()`는 최신 `build_free_hub_pages.SHELL`의 언어 전환 블록까지 제거하도록 보강(no_bar 검증 실패 수정).
- 빌드 파일: vault 126,798B `a4fb945740314de8…` · card 519,816B `c700362e3a967c26…` · lecture 340,356B `ff512b195a6c81bc…` · jhopass 203,631B `a8c9c10b2116773b…` · excelapp 1,607,023B `3ad16a795131840c…` · ebooklab 382,995B `338a08f0ed104571…` (사이트 `index.html` = 라이브 sha256 일치; `homepage-repo/*.html` 사본 jho-pass 203,143B `96bbf9e72b8a9758…` · excelapp 1,606,537B `76f880be9094b849…` · ebooklab 382,509B `b4517da161864aea…` · card-studio 519,816B · lecture-recorder 340,218B `affc664fcc098a2d…` · index.html 2,513,588B `5f4fca57a44d707d…`).
- 등록 최신화: `personal-homepage/app.js`의 `webApps.{vault, card, lecture, jhopass, excelapp, ebooklab}` `pros`에 보완 기능 1항목씩 추가 · `build_single.py`로 `index.html` 재빌드 · `verify_no_plaintext.py` 통과 · `homepage-repo` 커밋·푸시.
- 검증: 라이브 Playwright `personal-homepage/qa/batch4_live_verify.py` **208/208 PASS** (vault 33 · card 35 · lecture 34 · jhopass 35 · excelapp 38 · ebooklab 33) — HTTP 200 · 잠금/공개 상태 유지 · 라이브 sha256 = 로컬 빌드 일치 · sw.js 버전 범프 · 사용법 열기/닫기(버튼·X·Esc·확인)와 내용(핵심 흐름·저장 위치·한계 고지) · 테마 토글과 새로고침 유지 · 대비 WCAG ≥ 4.5:1 · 인쇄 미디어에서 전용 시트만 표시(편집 UI 숨김)와 내용·높이(≤1047px)·표 머리글 대비 ≥ 7:1 · 내보내기 다운로드 파일명·내용 · 빈 상태에서 가짜 성공 없이 안내 · 데스크톱·모바일 390px 가로 넘침 0 · 툴바 터치 타깃 44px 이상 · 콘솔 오류 0 · 평문 비밀키·원문 표식 0건. **vault 추가**: 틀린 비밀번호 차단(오류 메시지 · 보관함 미진입) · 간편 PIN 설정 → 잠금 → 틀린 PIN 차단 → 맞는 PIN 재진입(모의 항목 유지) · 원문 모듈 스크립트 무변경·저장 키 구조 보존·백업 대비 삭제 0줄. 산출물 `downloads/batch4_6apps_20261230/`(스크린샷 34장 + `qa_batch4_result.json`).
- 미검증·한계: (1) 실제 프린터 출력과 브라우저 ‘PDF로 저장’ 대화상자는 헤드리스에서 누를 수 없어 print 미디어 CSS 렌더·시트 높이(≤A4 1장)까지만 확인했습니다. (2) **vault 는 실계정 로그인을 하지 않았습니다** — Firebase 인증은 모의 응답(가짜 ID 토큰), Firestore 는 차단(오프라인 캐시 경로: 모의 암호문 + 기기 키로 보관함 열림·간편 PIN 잠금/재진입)으로만 검증했고, 실제 클라우드 동기화·실데이터 읽기/쓰기는 이번에 다시 검증하지 않았습니다(암호화·인증·동기화 코드 무변경). 그 검증에서 모의 Firestore 차단으로 생긴 SDK 연결 오류 로그와, 5종 잠금 앱에서 QA 가 차단한 모의 로그인 400 응답의 브라우저 리소스 로그만 콘솔 오류 집계에서 제외했습니다. (3) lecture 의 JSON 내보내기는 가장 최근에 저장된 노트 1개 기준이고 오디오 원본은 포함하지 않습니다. card 의 인쇄 요약은 기본 내장 샘플 명함 데이터(김서연·스튜디오 온) 기준으로 확인했습니다. (4) `build_sites.py` 가 보고한 **daehang-jh(4건) · pilji-jh(6건) 경고는 이번 작업 전부터 있던 것**으로 배치4 범위 밖이라 손대지 않았습니다.
- 재빌드:
  ```bash
  python3 personal-homepage/build_card_studio_page.py
  python3 personal-homepage/build_jho_pass_page.py
  python3 personal-homepage/build_kmong_pages.py excelapp
  python3 personal-homepage/build_kmong_pages.py ebooklab
  python3 personal-homepage/build_lecture_public.py
  python3 personal-homepage/firebase-hosting/build_sites.py card lecture pass excelapp ebooklab
  cd personal-homepage/firebase-hosting && HOME=/workspace/tooling/home firebase deploy --only hosting:card,hosting:lecture,hosting:pass,hosting:excelapp,hosting:ebooklab --project vault-jh
  cd /workspace/secure-vault-repo && HOME=/workspace/tooling/home firebase deploy --only hosting --project vault-jh
  python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)"
  cp tmp/drive_homepage/index.html homepage-repo/index.html
  python3 personal-homepage/verify_no_plaintext.py
  python3 personal-homepage/qa/batch4_live_verify.py
  ```

## 배치5 — 마지막 5종(rideon·tm10·stay·play11·typearcade) 필수 기능 보완 (2026-12-30)

정호 님이 12-30 23:27 KST 뮤제 회의실 `#1846` **`"한도 많이 남았으니 비서실 마져 진행 마치자"`** 로 비서실 웹앱 배치5(**마지막 5종: `rideon · tm10 · stay · play11 · typearcade`**) 보완·배포·등록 최신화를 승인했습니다. 배치1~4와 같은 품질 기준 — 잠금/공개 상태·기존 데이터·저장 키·계산식·게임 로직 무변경, 가짜 수치·거짓 성공 금지, 평문 비밀키 0건 — 으로 진행했습니다.

### 앱별 보완 요약

| 앱 | 주소 | 상태 | sw.js | 라이브 크기 | sha256 앞 16 | QA | 추가·보완 |
|---|---|---|---|---|---|---|---|
| RideOn Korea (`rideon`) | https://rideon-jh.web.app/ | 공개 유지 | `rideon-v3-6-batch5` | 288,763 B | `33e0942798ef00e0` | 31/31 | 📖 **사용법** 모달(헤더 · 빠른 시작·4탭·저장 위치 IndexedDB `rideon_pro_db`·한계) · 기록함 **🖨 A4 1장 주행 요약 인쇄/PDF** · **⇩ TXT 요약**(기록 없으면 안내만 · 거짓 성공 없음) |
| 데이터 확인 프로그램 (`tm10`) | https://tm10-jh.web.app/ | 잠금 유지 | `tm10-root-v2` | 282,062 B | `5c7120ae7474b10b` | 30/30 | 📖 **사용법** 모달(빠른 순서·계산식·판정·저장 위치 `SLEEVE_859541_TM10_SLOTS_V3`·한계) · 전달표 **⇩ TXT 보정 요약** · 인쇄 표 머리글 대비(#d3d9e1) · 인쇄 시 동기화 배지(`#gm-sync`)·잠금 껍데기 머리글 숨김 · 모바일 헤더/전달표 버튼 44px |
| 단기임대 관리 (`stay`) | https://goodmondaysljh-cyber.github.io/JH-web-project/ | 로그인 게이트 유지 | `jh-pms-v2` | 422,599 B | `e347028e44e4ab05` | 25/25 | 📖 **사용법 · 앱 안내** 모달(로그인 화면 + 로그인 후 상단 헤더 진입) — 시작하기·로그인 유지·5탭·문자 템플릿·Firestore(`jh-rental-manager`) 저장·백업·한계. 정적 레이어만 추가, 인증 로직·`data.json`·저장 구조 무변경 |
| 미니게임 아케이드 (`play11`) | https://goodmondaysljh-cyber.github.io/play11-site/ | 공개 유지 | `play11-v4` | 3,030,209 B | `bc0be5a1c9eab6b3` | 23/23 | 허브 **📖 사용법 · 게임별 조작 안내** 패널 — 16종 게임 조작 한눈에·시작 방법·소리·기록 미저장/마이크·한계. 기존 ‘ⓘ 이용 안내 · 이미지 출처’ 보존 |
| 타자 아케이드 PRO (`typearcade`) | https://legendary-muffin-0e609a.netlify.app/ | 공개 유지 | `typearcade-v13-batch5` | 726,669 B | `f62da468e0cec397` | 32/32 | 📖 **사용법** 모달 · 학습 리포트 **🖨 A4 1장 인쇄/PDF · ⇩ TXT 요약 · ⇩ JSON 백업** · **모바일 390px 보강**(헤더 압착·83px 가로 넘침 해소 → 세로 스크롤) |

- 검증: 라이브 Playwright `personal-homepage/qa/batch5_live_verify.py` **141/141 PASS** (2026-12-30 23:58 KST) — HTTP 200 · 잠금/공개 상태 유지 · **라이브 sha256 = 로컬 빌드 일치** · sw.js 버전 범프 · 사용법 열기/닫기(X·Esc·확인)·내용/깨진 값 0 · 인쇄 전용 시트만 표시·A4 1장 높이(rideon 267px · tm10 가로 351px · typearcade 511px)·표 머리글 대비 13.18:1 · TXT/JSON 다운로드 내용 · 390px 가로 넘침 0 · 터치 타깃 ≥ 44px · 콘솔 오류 0.
- 배포: Firebase Hosting `tm10·rideon` · GitHub Pages `JH-web-project`(main `b4ca7ac`) · `play11-site`(main `1c65aa1`, **gh-pages `7f59248`** — Pages 소스가 gh-pages 브랜치라 함께 반영) · Netlify `typearcade-pro`(main `6bffb29` → Netlify 자동 배포, 라이브 일치 확인) · `homepage-repo`(app.js `pros` 5종 갱신 + 재빌드 `index.html` · `rideon/` · `tm10.html`).
- 등록 최신화: `personal-homepage/app.js` `webApps.{stay, play11, typearcade, tm10, rideon}.pros` 1항목씩 추가 → `build_single.py` 재빌드 → `verify_no_plaintext.py` 통과.
- 산출물: `downloads/batch5_5apps_20261230/` (스크린샷 24장 + `qa_batch5_result.json`), 백업 `backups/batch5_20261230/`.
- 미검증·한계: (1) `stay` 는 실계정 로그인을 하지 않아 로그인 화면·모달까지만 라이브 검증 — 로그인 후 헤더의 📖 사용법 버튼은 코드 경로(정적 포함)만 확인. (2) `typearcade` 는 Netlify 공개 API로 `repo_url`·게시 배포가 `typearcade-pro` GitHub 저장소와 이어짐을 확인하고 push 뒤 라이브 일치로 자동 배포를 확인했습니다(Netlify 토큰 불필요). (3) 실제 프린터 출력·‘PDF로 저장’ 대화상자는 헤드리스에서 확인 불가 → print 미디어 렌더·시트 높이·머리글 대비까지만 확인. (4) `rideon` 텍스트 내보내기는 시드 QA 기록(실제 2건+데모 1건) 기준. (5) `build_sites.py` 가 보고한 daehang-jh·pilji-jh 경고는 작업 전부터 있던 범위 밖 항목이라 손대지 않았습니다.
- 재빌드:
  ```bash
  python3 scratch/patch_batch5_tm10.py && python3 personal-homepage/build_tm10_page.py && cp personal-homepage/tm10.html homepage-repo/tm10.html
  python3 personal-homepage/firebase-hosting/build_sites.py tm10 rideon
  cd personal-homepage/firebase-hosting && HOME=/workspace/tooling/home firebase deploy --only hosting:tm10,hosting:rideon --project vault-jh
  python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)" && cp tmp/drive_homepage/index.html homepage-repo/index.html
  python3 personal-homepage/verify_no_plaintext.py
  python3 personal-homepage/qa/batch5_live_verify.py
  ```

## 배치6 — 비서실 마지막 4종(kiosk·med24pro·rideonOffline·welcome) 정리 · **33/33 완주** (2026-12-31)

정호 님이 12-31 00:07 KST **`"남은것도 마무리 하자"`** 로 비서실 웹앱 33개 중 마지막 남은 특수/보류 4종(`kiosk · med24pro · rideonOffline · welcome`)의 정리·보완을 승인했습니다. 기존 데이터·로직·잠금/공개 상태·저장 키 무변경, 가짜 수치·거짓 성공 금지, 평문 비밀키 0건 원칙으로 진행해 **비서실 33/33(100%) 완주**를 마쳤습니다.

### 4종 요약

| 앱 | 대상/URL | 상태 | 배포 | 크기 | sha256 앞 16 | QA | 추가·보완 |
|---|---|---|---|---|---|---|---|
| 스마트 공구 관리 키오스크 (`kiosk`) | 드라이브 폴더 `17qzoZKeu5rgfJ92cLvfcu0Sk-l-NoIru` 안 `smart_tool_kiosk_v3-1/tool_management_kiosk.html` (파일 ID `1ioT95arFnqataeA7szZTCylvvB9-8IwP`) — 웹 배포 URL 없음 | **드라이브 전용 유지** (공개 배포 안 함) | Google Drive 파일 교체 (`--replace`, version 8→13, md5 `84078fef62b144514d57017b6c280c47`) | 368,775 B | `2c6664b36d71958f` | 32/32 (파일) | 헤더 **📖 사용법** 버튼 → 자체 스타일 모달(무엇을 하는 파일인지 · 현장 PC에서 `start_kiosk_server.bat`→`server.py` `http://localhost:8000`·SQLite DB 로컬 실행 · HTML 단독 열기/오프라인 한계 · 데이터 저장·백업 · 드라이브 전용·임시 터널·초기 비번 주의). 좁은 화면(≤767px) 헤더 2줄 접힘·세로 스크롤 허용·파비콘 404 제거. 공구·생산·소모품 로직·저장 키 무변경 |
| 안심메디24 PRO (`med24pro`) | https://med24-pro-jh.web.app/ | **잠금 유지** (비밀번호 잠금 껍데기 + 암호문) | Firebase Hosting `hosting:med24pro` 재배포 · sw `med24pro-root-v2-batch6` | 97,195 B | `7305717a46f11c42` | 25/25 | 상단 **정식 최신판: med24-jh.web.app** 이동 배너(새 창·noopener, `이 주소는 별존 백업`) + **📖 사용법** 모달(이 앱은 · 사용 순서 · 저장되는 것 `ansimmedi24:favorites`·`recents` · 한계/주의 · OSM 데이터·의료 조언 아님). 검색·지도·음성·즐겨찾기 로직 무변경 |
| RideOn 오프라인 지도 (데모) (`rideonOffline`) | https://rideon-jh.web.app/offline-demo/ | **공개 유지** (데모) | Firebase Hosting `hosting:rideon` 재배포 · sw `offline-demo-v3-batch6` | 35,553 B (app.css 27,981 B) | `6995a90e426bd06d` | 23/23 | 상단 **🧪 오프라인 데모 전용** 띠 + **정식 RideOn Korea `rideon-jh.web.app`** 링크 + 헤더 **📖 사용법** 모달(이 페이지는 · 되는 것 · 사용 순서 · 저장 위치 IndexedDB `rideon_offline_demo_db`·localStorage 설정·Cache Storage 타일 · 한계: 벡터 줌 0–10·온라인 타일·데모 별도 저장). 데모 로직·지도 데이터 무변경 |
| 대도동 스테이 웰컴북 (`welcome`, 구버전) | https://goodmondaysljh-cyber.github.io/homepage/welcome/ | **게스트 공개 유지** (비번 없음) | GitHub Pages `homepage-repo` `ec3377d` (welcome/index.html) | 49,776 B | `69969f5bd27047ae` | 23/23 | 상단 **최신판: welcomebook-jh.web.app (호스트용 편집 스튜디오 · 비밀번호 잠금)** 안내 띠 + 헤더 **📖 사용법·안내** 버튼 → 모달(이 페이지는 · 사용 방법 · 최신판 안내 · 한계/주의, 국문·영문 전환 시 함께 번역). 기존 웰컴북 내용(체크인·주차·객실·분리수거·화재·옵션·주변 장소) 무변경 |

- 검증: `personal-homepage/qa/batch6_live_verify.py` **71/71 PASS** (라이브 3종, 2026-12-31) + `scratch/check_batch6_kiosk.py` **32/32 PASS** (kiosk 파일, 로컬 HTTP+/api/state 스텁) = **103/103**. HTTP 200 · 잠금/공개 상태 유지 · **라이브 sha256 = 로컬 빌드 일치** · sw.js 버전 범프 · 평문 비밀키 0건 · 📖 사용법 열기/닫기(X·Esc·확인)·내용/깨진 값 0 · 새 안내/링크(href·target `_blank`·rel `noopener`) · 기존 기능 보존 · 390px 가로 넘침 0 · 새 버튼 터치 타깃 ≥44px · 콘솔 오류 0.
- 배포: Drive 파일 교체(kiosk, 원본은 `backups/batch6_20261231/`에 보존) · Firebase Hosting `med24pro·rideon` (release complete) · GitHub Pages `homepage-repo` `ec3377d` (welcome/index.html · index.html · med24pro.html) → 라이브 `69969f5bd27047ae`·`900e9dd700c02ec6` 확인.
- 등록 최신화: `personal-homepage/app.js` `webApps.{kiosk, med24pro, rideonOffline, welcome}.pros` 1항목씩 추가 → `build_single.py` 재빌드 → `verify_no_plaintext.py` 통과(104 private strings · 6 tabs). **누적 33/33** — 비서실 webApps 33개 중 마지막 4종까지 배치1~6로 정리 완료(📖 사용법 pros 항목 기준 30/33 — `redev`·`pilji`·`daehang` 3종은 이번 지시 대상이 아니어서 손대지 않았고 별도 사용법 항목이 없습니다).
- 산출물: `downloads/batch6_last4_20261231/` (스크린샷 15장 + `qa_batch6_result.json` + `qa_batch6_kiosk_file.json`), 백업 `backups/batch6_20261231/` (원본 4종 + `sha256-before.txt`). 패치 스크립트: `scratch/patch_batch6_{kiosk,med24pro,rideonoffline,welcome,appjs}.py`.
- 미검증·한계: (1) `kiosk` 는 드라이브 전용 파일이라 웹 라이브 검증 대상이 없습니다 — 로컬 HTTP 서버에 `/api/state` 스텁을 붙여 파일·모달을 검증했고, Drive 재다운로드 sha256 일치로 업로드를 확인했습니다. `server.py`·DB·`start_kiosk_server.bat` 등 다른 파일은 건드리지 않았습니다. (2) `med24pro`·`welcome` 의 OSM 조회·외부 지도 링크는 헤드리스에서 초기 조회 1회 기준 콘솔 오류 0만 확인했습니다(기관 데이터 품질은 OpenStreetMap 원천에 따름). (3) `welcome` 의 `welcomebook-jh.web.app` 은 호스트용 편집 스튜디오(비밀번호 잠금)이고 게스트 공개 웰컴북은 여전히 이 페이지이며 예약 안내 문자도 이 주소를 씁니다 — 그래서 안내 띠에 "호스트용 편집 스튜디오 · 비밀번호 잠금"을 함께 적었습니다. (4) `build_sites.py` 가 보고하는 daehang-jh·pilji-jh 경고는 작업 전부터 있던 범위 밖 항목이라 손대지 않았습니다. 다른 29종 앱 파일 무변경.
- 재빌드:
  ```bash
  python3 scratch/patch_batch6_kiosk.py && python3 scratch/check_batch6_kiosk.py   # kiosk 드라이브 파일 검증 → gog drive upload --replace 로 교체
  python3 personal-homepage/build_free_hub_pages.py med24pro && python3 personal-homepage/firebase-hosting/build_sites.py med24pro
  python3 scratch/patch_batch6_rideonoffline.py
  cd personal-homepage/firebase-hosting && PATH=/workspace/tooling/npm-global/bin:/workspace/tooling/node-v20.18.1-linux-x64/bin:$PATH HOME=/workspace/tooling/home firebase deploy --only hosting:med24pro,hosting:rideon --project vault-jh
  python3 scratch/patch_batch6_welcome.py && python3 scratch/patch_batch6_appjs.py
  python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)" && cp tmp/drive_homepage/index.html homepage-repo/index.html
  python3 personal-homepage/verify_no_plaintext.py && python3 personal-homepage/qa/batch6_live_verify.py
  ```
