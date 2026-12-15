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

## v6.4 — 2차 Firebase 독립 분리: 은성 스터디 · 명함 스튜디오 (2026-12-14)

1차(`dues-jh`·`lecture-jh`)에 이어 **은성 AI경매 스터디**와 **명함 스튜디오 CardCraft**를 독립 사이트로 옮겼습니다.

- **새 주소** — `https://eunseong-jh.web.app/`(은성 AI경매 스터디, 회원 비밀번호 잠금 그대로) · `https://card-jh.web.app/`(명함 스튜디오, 잠금·Firebase 동기화 그대로).
- **배포 구조** — 1차와 같은 `personal-homepage/firebase-hosting/`에 타깃 `eunseong`·`card`를 더했습니다.
  `build_sites.py eunseong card`가 `homepage-repo/eunseong/index.html`과 `personal-homepage/card-studio/index.html`(잠금 껍데기 + AES-256-GCM 암호문 한 덩어리)을 **바이트 그대로** 복사하고 아이콘·파비콘만 만들며, 매니페스트(`id`·`start_url`·`scope` `/`, eunseong은 `manifest.webmanifest`, card는 `manifest.json`)·서비스워커 등록·암호문 존재를 검사합니다.
- **PWA(루트 기준)** — 두 사이트 모두 화면 이동은 네트워크 우선, 스크립트·스타일·폰트만 SWR, Firebase(Firestore·인증)·Gemini 요청은 그대로 통과. `favicon.ico`·`icons/favicon-32.png`를 넣고 `<head>`에 파비콘 링크를 붙여 주소창 404를 없앴습니다.
  - 주의: Firebase Hosting이 `/index.html`을 `/`로 301 넘기므로, SW는 리디렉트 응답을 캐시하지 않고 `/` 응답만 저장합니다(리디렉트 응답은 오프라인 화면 이동에 쓸 수 없음).
- **상단 링크 갱신** — 은성 스터디의 회비 정산기·강의 녹음기 링크를 새 주소로 바꿨습니다.
  암호문 안 기본값(`duesUrl`·`recorderUrl`, 각 3곳)을 복호화→문자열 교체→재암호화(같은 비밀번호·PBKDF2 310,000회·AES-256-GCM, salt/iv 새로)로 갱신했고,
  실제 화면은 Firestore `eunseong-ai-auction-study` `settings/site_config`의 `duesUrl`·`recorderUrl` 두 필드도 같은 주소로 PATCH했습니다(다른 설정 18개 필드는 그대로).
- **홈페이지 연결** — `data/pickle-office-private.json`의 `apps.links.card.href`를 `https://card-jh.web.app/`로 바꿔 비서실 「앱 열기」가 새 주소로 열립니다(은성 스터디는 홈페이지 아카이브에 카드가 없어 바꿀 링크가 없음). `index.html`은 암호문(pickle-vault) 한 줄만 바뀌었습니다.
- **검증(실서비스)** — `python3 personal-homepage/qa/test_firebase_sites_2.py` → 확인 21건 · 문제 0건.
  두 사이트 모두 HTTP 200 · 콘솔/페이지 오류 0 · 실패 요청 0 · SW scope `https://<site>/` · `Page.getInstallabilityErrors` 0건 · 390px 가로 넘침 0 · 오프라인 새로고침 정상.
  은성 스터디는 잠금 해제까지 해서 상단 「회비 정산기」·「강의 녹음기」가 `dues-jh.web.app`·`lecture-jh.web.app`을 여는 것을 확인했습니다.
  스크린샷 `downloads/fb_eunseong_online.png` · `downloads/fb_eunseong_unlocked.png` · `downloads/fb_card_online.png`.
- **재배포**
  ```bash
  python3 personal-homepage/firebase-hosting/build_sites.py eunseong card
  cd personal-homepage/firebase-hosting && firebase deploy --only hosting:eunseong,hosting:card --project vault-jh
  ```

## v6.5 — 3차 Firebase 독립 분리: 전자입찰 · 대항력 판별기 · 매도·세금 (2026-12-14)

2차(`eunseong-jh`·`card-jh`)에 이어 **전자입찰**·**대항력 소멸 판별기**·**매도·세금 관리**를 독립 사이트로 옮겼습니다.

- **새 주소** — `https://bid-jh.web.app/`(전자입찰) · `https://daehang-jh.web.app/`(대항력 소멸 판별기) · `https://saletax-jh.web.app/`(매도·세금 관리). 셋 다 비밀번호 잠금(AES-256-GCM) 그대로입니다.
- **배포 구조** — 같은 `personal-homepage/firebase-hosting/`에 타깃 `bid`·`daehang`·`saletax`를 더했습니다.
  `build_sites.py bid daehang saletax`가 `homepage-repo/bid.html`·`daehang.html`·`sale-tax.html`(잠금 껍데기 + 암호문 한 덩어리)의 **껍데기 `<head>`에만 PWA 링크**를, `</body>` 앞에 서비스 워커 등록을 넣고,
  **암호문(payload)은 바이트 그대로** 둡니다(넣은 뒤 원본과 문자열 대조, 다르면 중단). 아이콘·파비콘은 `make_app_icons.py`가 잠금 화면 표식(📑·⚖️·🧾)과 같은 색으로 그립니다.
- **PWA(루트 기준)** — 매니페스트는 셋 다 `manifest.webmanifest`(`id`·`start_url`·`scope` `/`), 화면 이동은 네트워크 우선, 스크립트·스타일·폰트만 SWR, Firestore·구글 API 요청은 그대로 통과. `favicon.ico`·`icons/favicon-32.png` 포함.
  - 서비스 워커 등록은 `*.web.app` 호스트에서만 실행합니다 — 깃허브 페이지 사본(`/homepage/bid.html` 등)은 예전과 똑같이 동작합니다.
- **홈페이지 연결** — `data/pickle-office-private.json`의 `apps.links.bidtracker`·`daehang`·`saletax`를 새 주소로 바꿨습니다. `app.js`의 `OFFICE_APP_PAGES`에서 이 셋을 빼서 비서실 「앱 열기」가 항상 독립 주소를 엽니다(오리진이 달라 세션은 넘어가지 않으므로 그 사이트에서 비밀번호를 한 번 넣습니다). 판별기의 「추천 리포트」는 새 주소 뒤에 `#daily`를 붙여 열면 잠금을 푼 뒤 그 탭으로 바로 갑니다.
- **검증(실서비스)** — `python3 personal-homepage/qa/test_firebase_sites_3.py` → 확인 40건 · 문제 0건.
  세 사이트 모두 HTTP 200 · 콘솔/페이지 오류 0 · 실패 요청 0 · SW scope `https://<site>/` · `Page.getInstallabilityErrors` 0건 · 390px 가로 넘침 0 · 오프라인 새로고침 잠금 화면 정상 · **배포된 암호문이 로컬 사본과 바이트 동일** · 잠금 해제 후 본문 복호화까지 확인.
  스크린샷 `downloads/fb_bid_online.png` · `downloads/fb_daehang_online.png` · `downloads/fb_saletax_online.png`(+ `_unlocked`·`_offline`).
- **재배포**
  ```bash
  python3 personal-homepage/firebase-hosting/build_sites.py bid daehang saletax
  cd personal-homepage/firebase-hosting && firebase deploy --only hosting:bid,hosting:daehang,hosting:saletax --project vault-jh
  ```

## v6.6 — 4차 Firebase 독립 분리: 경매 낙찰가·세무손익 · 부동산 수익률 · 데이터 확인 (2026-12-15)

3차(`bid-jh`·`daehang-jh`·`saletax-jh`)에 이어 **경매 낙찰가·세무손익 계산기**·**부동산 수익률 계산기**·**데이터 확인 프로그램**을 독립 사이트로 옮겼습니다.

- **새 주소** — `https://bidtax-jh.web.app/`(경매 낙찰가·세무손익) · `https://estate-jh.web.app/`(부동산 수익률) · `https://tm10-jh.web.app/`(데이터 확인). 셋 다 비밀번호 잠금(AES-256-GCM) 그대로입니다.
- **배포 구조** — `personal-homepage/firebase-hosting/`에 타깃 `bidtax`·`estate`·`tm10`을 더했습니다.
  `build_sites.py bidtax estate tm10`이 `homepage-repo/bid-tax.html`·`estate.html`·`tm10.html`(잠금 껍데기 + 암호문 한 덩어리)의 **껍데기 `<head>`에만 PWA 링크**를, `</body>` 앞에 서비스 워커 등록을 넣고,
  **암호문(payload)은 바이트 그대로** 둡니다(넣은 뒤 원본과 문자열 대조, 다르면 중단). 아이콘·파비콘은 `make_app_icons.py`가 잠금 화면 표식(🧮·📈·📏)과 같은 색으로 그립니다.
  각 빌드 스크립트(`build_bid_tax_page.py`·`build_estate_page.py`·`build_tm10_page.py`)의 `SHELL`에도 같은 PWA 태그를 넣어, 다시 빌드해도 유지됩니다.
- **PWA(루트 기준)** — 매니페스트는 셋 다 `manifest.webmanifest`(`id`·`start_url`·`scope` `/`), 화면 이동은 네트워크 우선, 스크립트·스타일·폰트만 SWR, Firestore·구글 API 요청은 그대로 통과. `favicon.ico`·`icons/favicon-32.png` 포함.
  - 서비스 워커 등록은 `*.web.app` 호스트에서만 실행합니다 — 깃허브 페이지 사본(`/homepage/bid-tax.html` 등)은 예전과 똑같이 동작합니다.
- **홈페이지 연결** — `data/pickle-office-private.json`의 `apps.links.bid`·`estate`·`tm10`을 새 주소로 바꿨습니다. `app.js`의 `OFFICE_APP_PAGES`가 비었으므로 비서실 「앱 열기」는 항상 독립 주소를 엽니다(오리진이 달라 세션은 넘어가지 않으니 그 사이트에서 비밀번호를 한 번 넣습니다).
- **검증(실서비스)** — `python3 personal-homepage/qa/test_firebase_sites_4.py` → 확인 42건 · 문제 0건.
  세 사이트 모두 HTTP 200 · 콘솔/페이지 오류 0 · 실패 요청 0 · SW scope `https://<site>/` · `Page.getInstallabilityErrors` 0건 · 390px 가로 넘침 0 · 오프라인 새로고침 잠금 화면 정상 · **배포된 암호문이 로컬 사본과 바이트 동일** · 잠금 해제 후 본문 복호화까지 확인.
  `python3 personal-homepage/qa/test_office_links_4.py` → 비서실 잠금 해제 뒤 부동산·경매·데이터 세 행의 「앱 열기」가 새 주소를 새 창으로 엽니다(문제 0건).
  스크린샷 `downloads/fb_bidtax_online.png` · `downloads/fb_estate_online.png` · `downloads/fb_tm10_online.png`(+ `_unlocked`·`_offline`).
- **재배포**
  ```bash
  python3 personal-homepage/firebase-hosting/build_sites.py bidtax estate tm10
  cd personal-homepage/firebase-hosting && firebase deploy --only hosting:bidtax,hosting:estate,hosting:tm10 --project vault-jh
  ```

## v6.7 — 5차(최종) Firebase 독립 분리: RideOn Korea · 홈페이지 허브 루트 PWA (2026-12-15)

마지막 남은 **RideOn Korea**를 독립 사이트로 옮기고, 통합 홈페이지(`/homepage/`) 자체를 폰에 설치하는 루트 PWA로 만들었습니다.

- **새 주소** — `https://rideon-jh.web.app/` (`site_id` `rideon-jh`, 타깃 `rideon`). 기존 `https://goodmondaysljh-cyber.github.io/homepage/rideon/`은 그대로 남습니다.
- **허용 도메인 2곳** — Cloudflare Worker `rideon-api`의 `ALLOWED_ORIGINS`에 `https://rideon-jh.web.app`을 넣어 재배포했고(새 오리진 200 · 기존 오리진 200 · 그 밖 오리진 403), 카카오 디벨로퍼스 `RideOn Korea`(앱 ID 1692715) JavaScript 키의 **JavaScript SDK 도메인**에 `https://rideon-jh.web.app`을 추가했습니다.
- **PWA(루트 기준)** — `build_sites.py rideon`이 `homepage-repo/rideon/`(하위 경로용 원본)을 사이트 루트 기준으로 옮깁니다.
  매니페스트 `id`·`start_url`·`scope` `/`, 서비스 워커 앱 셸·캐시 키 `./index.html` → `/`, 301 리디렉트 응답은 캐시하지 않습니다(Firebase Hosting이 `/index.html`을 `/`로 넘김).
  앱 안의 `WORKER_JS`(복사용 Worker 코드)도 같은 오리진 목록으로 맞췄습니다.
- **홈페이지 허브 루트 PWA** — `homepage-repo/manifest.webmanifest`(`id`·`start_url`·`scope` `/homepage/`, 이름 `GoodMondays`) + `icons/hub-*.png`(192·512·maskable·apple-touch, `make_app_icons.py`가 🌐 표식으로 그림) + `sw.js`(v3, 앱 셸에 `/homepage/` 화면·매니페스트·허브 아이콘 추가, 네트워크 우선, 리디렉트 캐시 금지, Firestore·인증 요청은 그대로 통과).
  `personal-homepage/index.html`(빌드 템플릿) `<head>`에 매니페스트·애플 터치 아이콘을, `</body>` 앞에 깃허브 페이지 `/homepage/`에서만 등록하는 서비스 워커 코드를 넣었습니다.
- **홈페이지 연결** — `data/pickle-office-private.json`의 `apps.links.rideon`을 `https://rideon-jh.web.app/`로 바꿨습니다. 비서실 앱 11종(vault·dues·lecture·card·bid·daehang·saletax·bidtax·estate·tm10·rideon)이 모두 `*.web.app`을 가리킵니다.
- **검증(실서비스)** — `python3 personal-homepage/qa/test_firebase_sites_5.py` → 확인 15건 · 문제 0건
  (HTTP 200 · 콘솔/페이지 오류 0 · 실패 요청 0 · SW scope `https://rideon-jh.web.app/` · 설치 가능성 오류 0 · 390px 넘침 0 · manifest `/` · Worker API 200 · 카카오맵 SDK 로드 · 오프라인 새로고침 정상).
  `python3 personal-homepage/qa/test_hub_pwa.py` → 통합 홈페이지 실서비스(HTTP 200 · 오류 0 · SW scope `/homepage/` · 설치 가능성 0 · 오프라인 정상 · 비서실 RideOn 행이 `rideon-jh.web.app`).
  스크린샷 `downloads/fb_rideon_online.png`·`downloads/fb_rideon_offline.png`·`downloads/fb_hub_online.png`.
- **재배포**
  ```bash
  python3 personal-homepage/firebase-hosting/build_sites.py rideon
  cd personal-homepage/firebase-hosting && firebase deploy --only hosting:rideon --project vault-jh
  # 홈페이지(허브): python3 personal-homepage/build_single.py --password "$(cat secrets/homepage_vault_password.txt)" \
  #   && cp tmp/drive_homepage/index.html homepage-repo/index.html && git -C homepage-repo commit -am "..." && git -C homepage-repo push
  ```

## Tailwind CDN → 프리빌드 CSS (2026-12-15)

`bid-tax.html`·`dues.html`·`lecture-recorder/index.html` 세 앱은 `cdn.tailwindcss.com`(프로덕션 비권장·콘솔 경고)을 걷어내고, 필요한 클래스만 미리 만든 CSS를 원본 HTML의 `<style>`로 넣었습니다. 앱 코드·레이아웃은 그대로이고, 교체 전후 모바일 화면은 픽셀 차이 0.00%로 확인했습니다.

- 원본은 `personal-homepage/bid-tax-src.html`, `personal-homepage/dues-src.html`, `personal-homepage/lecture-recorder/src.html`이며 절차는 `personal-homepage/README.md`의 같은 제목 항목에 적어 두었습니다.
- **주의**: 코드에서 클래스 이름을 문자열로 조합하면(`'bg-' + color` 같은 방식) 프리빌드 CSS에서 그 클래스가 빠집니다. 지금 세 앱은 완전한 클래스 문자열만 씁니다.
- 남은 것: `dues`·`lecture`의 `@babel/standalone`(브라우저 JSX 변환) 경고 — JSX를 미리 컴파일해야 사라집니다.
