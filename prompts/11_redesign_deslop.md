# T5-redesign: AI Slop 제거 단일 컬럼 개편 및 3색 시안 캡처

## 목표
현재 Vercel 배포 화면의 AI slop 요소(둥근 회색 박스 12개, `01/02/03` 장식 번호, 대형 색깔 KPI 숫자, `→`/`·` 남발, 딥 틸 기본 템플릿, 광고 카피 같은 40px Hero)를 걷어내고, **실제 백엔드·AI 개발자가 직접 만든 단일 컬럼 엔지니어링 문서형 포트폴리오**로 개편한다. 아울러 사용자가 직접 비교 선택할 수 있게 3가지 색 시안의 실제 `1440px` 렌더링 스크린샷을 저장한다.

## 읽을 파일 (모두 읽기 전용 참조)
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- `/Users/woals/.agents/skills/frontend-design/SKILL.md` (AI-generated design tells 체크리스트 참고)
- `/Users/woals/Desktop/취업준비/portfolio-site/brand.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/DESIGN.md`
- `/Users/woals/Desktop/취업준비/취업_2026하반기/04_지원기업/아정네트웍스_AI엔지니어/김재민_이력서_AI엔지니어_피드백반영.md` (자기소개 톤 참고 — **전화번호 등 개인정보는 절대 복사하지 않는다**)
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v1.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v2.md`

## 만들/수정할 파일 (소유권)
- `/Users/woals/Desktop/취업준비/portfolio-site/brand.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/DESIGN.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/src/**`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/screenshots/**`

**절대 건드리지 말 것**: `docs/역량매트릭스_김재민.md`, `docs/영상대본.md`, `docs/ai-log.md`, `docs/위임로그/**`, `README.md`, `content/cases/**`, `CLAUDE.md`, `prompts/**`, `submit/**`.

## 개편 설계 지침
### 1. AI Slop 요소 완전 제거
- 첫 화면에서 둥근 회색 박스 카드(`rounded-lg border bg-surface`)를 **전부 제거**한다(대표 역량 3박스, 프로젝트 3박스, 도구 2박스, AI 방식 4박스 모두 삭제).
- 순서가 아닌 항목의 `01 / 02 / 03`, `1. 2. 3. 4.` 번호와 장식용 모노스페이스 라벨을 삭제한다.
- 대시보드 같은 대형 색깔 KPI 숫자(`76.9% → 92.3%`, `404개`, `14.7초 → 5.8초`, `348 / 67개`)를 제거하고, 프로젝트 행 안의 담백한 평문으로 녹여 쓴다.
- 첫 화면에서 화살표(`→`), 가운뎃점(`·`) 연쇄, 긴 대시(`—`), ALL-CAPS eyebrow, `케이스 보기 →` 문구를 모두 없앤다. (`76.9% → 92.3%`는 `76.9%에서 92.3%로`, `AI 엔지니어 · 백엔드 개발자`는 `AI 엔지니어, 백엔드 개발자`, `Travill 2차 · 실배포 정산`은 쉼표나 줄바꿈으로 풀어 쓴다.)
- 그라데이션, 그림자, 떠오르는 hover 애니메이션, 이모지 금지.

### 2. 단일 컬럼 엔지니어링 문서형 레이아웃
- 첫 화면 최대 폭 **`max-width: 760px`** 단일 컬럼(`390px` 모바일 좌우 여백 `20px`, 데스크톱 좌우 여백 `24px`). 구역 구분은 넉넉한 상하 여백(`64px~72px`, 모바일 `48px~56px`)과 얇은 `1px solid var(--border)` 수평선만 쓴다.
- **머리말(`SiteHeader`)**: 왼쪽 `김재민`(담백한 15~16px 굵게), 오른쪽 평문 링크 `프로젝트` `소개` `연락` `GitHub`.
- **상단 소개(Hero — 40px 광고 카피 폐기)**:
  - `h1` `김재민` (`28px` / 모바일 `24px`, `font-weight: 700`, `letter-spacing: -0.025em`) + 직군 `AI 엔지니어, 백엔드 개발자`.
  - 최신 이력서(`김재민_이력서_AI엔지니어_피드백반영.md`)와 결을 맞춘 담백한 2문단 소개:
    1. `"AI가 코드를 빠르게 써 주는 지금, 개발자의 일은 무엇을 만들고 어떻게 확인할지 정하는 데 있다고 생각합니다. 결과가 그럴듯해 보여도 직접 테스트하고 다시 측정해 근거를 확인한 뒤에야 일을 끝냅니다."`
    2. `"겉으로 잘 돌아가는 AI 기능에서 틀린 곳을 찾아내는 일은 자신 있습니다. 아래는 여행 정산 서비스 Travill을 직접 설계하고 배포 서버와 실제 기기에서 검증하며 고친 기록입니다."`
  - 연락 링크 2개(`jaemin886@gmail.com`, `github.com/KJM0424`)를 얇은 밑줄 링크로 나란히 배치.
- **프로젝트 (캠프 3칸만 유지 — 이전 프로젝트는 첫 화면에 넣지 않는다)**:
  - 3열 박스 대신 **행(Row) 인덱스 리스트**. 순서: `Travill 2차` → `Travill 1차` → `최종 프로젝트`(상태: `준비 중`).
  - 각 행: 데스크톱에서는 좌측 고정 폭 메타(`2026.12`, `2026.11`, `준비 중`, 모바일은 제목 위 1줄) + 우측 제목(링크) + 1줄 설명 + 담백한 수치 1줄(`→` 없이 평문).
    - `Travill 2차`: `링크 하나로 함께 보는 여행 정산 (Next.js, FastAPI, Supabase)` / `생성 13장 92.3%, 사진 5장 100%, 첫 인식 14.7초에서 5.8초로 단축, 테스트 348건과 67건`
    - `Travill 1차`: `여행 영수증 AI 정산 MVP (Python, Streamlit, Gemini / Ollama)` / `지시문 수정으로 핵심 3필드 76.9%에서 92.3%로 개선, 테스트 404건`
    - `최종 프로젝트`: `타겟 공고 역량 매트릭스의 빈칸을 채우는 3주 프로젝트 기획 중`
  - 행 사이 얇은 `1px solid var(--border)` 구분선. 링크 hover 시 배경만 아주 미세하게(`var(--surface)`) 변하거나 밑줄만 또렷해지게 처리. `최종 프로젝트` 행도 2줄 높이로 자연스럽게 맞아 떨어져 빈 공백이 생기지 않아야 한다.
- **대표 역량 (3줄)**:
  - 3개 박스 대신 얇은 구분선 사이 **2열 정의 행**(모바일 1열 스택):
    1. `AI 결과 평가` — 영수증 13장 정답표로 지시문 버전을 비교해 핵심 3필드를 76.9%에서 92.3%로 올렸고, 2차에서는 배포 인식기로 같은 13장과 사진 5장을 다시 측정했습니다.
    2. `백엔드와 실배포 확인` — 화면과 DB 사이에 FastAPI 서버를 두고 행 단위 접근 제어(RLS)와 해시 토큰을 적용했으며, 배포 서버에서 첫 인식 지연을 14.7초에서 5.8초로 줄였습니다.
    3. `검증 중심 개발` — 설계와 테스트 기준을 먼저 정하고, 자동 테스트를 통과한 뒤에도 실제 브라우저 CORS와 아이폰 송금 화면에서 직접 눌러 확인해 오류를 고쳤습니다.
- **소개, 쓰는 도구, 작업 방식**:
  - 박스 6개 전부 삭제하고 깔끔한 정의 목록(`dl`):
    - `주력`: Python, FastAPI, Pydantic, pytest, LangGraph, LangChain, Supabase(Postgres), Docker, AWS EC2, nginx
    - `함께 씀`: Next.js, TypeScript, Tailwind CSS, Streamlit, Java, Spring Boot, PostgreSQL, PyTorch
    - `작업 방식`: `"설계 문서와 검증 기준을 먼저 정한 뒤 구현을 나누고, 결과는 정답표 측정과 실제 화면 확인으로 대조합니다. 코드를 빠르게 만드는 것보다 틀린 곳을 찾아 고친 근거를 남기는 데 시간을 씁니다."`
    - (`Redis`, `Kubernetes`, `협업` 단어 금지!)
- **연락**: 간결한 2줄(`이메일 jaemin886@gmail.com`, `GitHub github.com/KJM0424`) + 미니멀 푸터(`김재민` / `이메일`, `GitHub`).

### 3. 케이스 상세 페이지 (`/cases/[slug]`) 및 404
- 동일한 3색·Pretendard·단일 컬럼 리포트 톤 적용.
- 상단 불필요한 배지/박스 Chrome 최소화(`status`가 `준비 중`일 때만 텍스트 표기).
- 데스크톱에서는 왼쪽 얇은 텍스트 목차 + 오른쪽 `720px` 본문 유지, 표는 묵직한 외곽 박스(`rounded border`) 대신 가로선 중심(`border-top`/`border-bottom`)으로 기술 문서답게 정돈(`td` 줄바꿈·`.table-wrap` 가로 스크롤 유지).
- 404 페이지(`/not-found`)도 같은 단일 컬럼 톤 유지(`→`·장식 번호 없이).

### 4. `brand.md` · `DESIGN.md` 동기화
- `brand.md`: 한 줄 소개·말투·About 초안을 최신 이력서 톤과 맞추고, "AI 티 나는 기호(`→`, `·` 남발) 자제" 규칙 추가. (기존 출처표·확정 사실은 보존.)
- `DESIGN.md`: "단일 컬럼 엔지니어링 문서형" 레이아웃·크기 단계·박스 제거 원칙으로 전면 갱신하고, **3가지 색 시안**(WCAG 대비율 직접 계산 포함)을 정리한다. 기본 CSS 코드는 시안 1로 적용해 두고, 사용자가 고른 뒤 `:root` 3줄만 바꾸면 되도록 적는다:
  - **시안 1 (딥 잉크 문서형, 기본 적용)**: `--bg: #FFFFFF`, `--ink: #111111`, `--accent: #1D3557`
  - **시안 2 (순수 흑백 모노크롬)**: `--bg: #FFFFFF`, `--ink: #111111`, `--accent: #111111` (보조 `--muted: #525252`, 강조색 없이 밑줄·굵기로만 구분)
  - **시안 3 (딥 슬레이트 문서형)**: `--bg: #FAFAFA`, `--ink: #171717`, `--accent: #1E3A5F`

### 5. 빌드 + Playwright 3색 시안 캡처 및 검증
- `npx tsc --noEmit && npm run lint && npm run build` 모두 exit 0 확인.
- `next start`를 임시 포트(예: `3108`)로 백그라운드 실행하고, `/opt/anaconda3/bin/python3` Playwright로 확인:
  - **3가지 색 시안 `1440x900` full-page 스크린샷** (`page.add_style_tag`로 `:root` 변수만 교체해 정확한 실렌더 비교 생성):
    - `docs/screenshots/preview-theme-1-ink.png` (`--bg: #FFFFFF; --ink: #111111; --accent: #1D3557;`)
    - `docs/screenshots/preview-theme-2-mono.png` (`--bg: #FFFFFF; --ink: #111111; --accent: #111111; --muted: #525252;`)
    - `docs/screenshots/preview-theme-3-slate.png` (`--bg: #FAFAFA; --ink: #171717; --accent: #1E3A5F;`)
  - 표준 검증 스크린샷 5장도 새 디자인으로 갱신:
    - `docs/screenshots/desktop-home-1440.png` (시안 1과 동일)
    - `docs/screenshots/mobile-home-390.png`
    - `docs/screenshots/desktop-v2-1440.png`
    - `docs/screenshots/mobile-v2-390.png`
    - `docs/screenshots/desktop-404-1440.png`
  - 5개 경로(`/`, `/cases/travill-v1`, `/cases/travill-v2`, `/cases/final`, `/not-a-page`)에서 `1440px`·`390px` 가로 넘침 0건, 콘솔 에러 0건, `/not-a-page` HTTP 404 및 한국어 안내 확인.
  - 검증 끝나면 반드시 임시 `next start` 프로세스를 종료(`kill`)하고 포트 해제 확인!

## 지킬 규칙
- `CLAUDE.md` 3장 1~6번 전 규칙 준수(실제 AI 사용 시각·작업 시간 0건, 금지어·이모지·타인 실명·전화번호·집 주소·키 0건).
- 소유 파일 외 수정 금지, `git push` 금지.

## 완료 기준
- `npx tsc --noEmit`, `npm run lint`, `npm run build` exit 0.
- Playwright 5페이지 검증 통과 + 3색 시안 PNG 3장 및 표준 검증 PNG 5장 저장.
- 민감정보·타인 실명·전화번호·금지어·AI 작업 시각 grep 0건 (`jaemin886@gmail.com`만 의도된 노출).

## 보고 형식
1. 개편 요약(걷어낸 AI slop 요소 vs 바꾼 구조)
2. `tsc`·`lint`·`build` 및 Playwright 검증 표
3. 저장된 3색 시안 3장·검증 스크린샷 5장 경로
4. 자가 grep 검증 결과 및 발견한 이슈(있으면)

Placement: this machine (local), the user's workspace is local.
