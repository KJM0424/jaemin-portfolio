# T6-presentation-pdf: 7분 발표 자료 HTML 및 PDF 제작

## 목표
원티드 AI 네이티브 커리어 캠프 3차 프로젝트 **7분 발표용 슬라이드(16:9, 10쪽)**를 확정 디자인(**시안 3 딥 슬레이트 문서형**)에 맞춰 `docs/presentation/index.html`로 제작하고, Playwright로 `docs/presentation/김재민_포트폴리오_발표.pdf`와 검수용 슬라이드 PNG 10장을 생성한다.

## 읽을 파일 (먼저 모두 읽을 것)
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/brand.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/DESIGN.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v2.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v1.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/역량매트릭스_김재민.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/ai-log.md`
- `/Users/woals/Downloads/261214_이력서_피드백_정리.md` (**주의: 멘토 실명·개인정보·타 프로젝트 세부 내용은 절대 옮기지 말고, "Evaluation 관점", "읽기 쉬운 설명" 같은 피드백 요지만 인용한다**)

## 만들/수정할 파일 (소유권)
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/presentation/index.html`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/presentation/김재민_포트폴리오_발표.pdf`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/presentation/slides/slide-01.png` ~ `slide-10.png` (육안 검수용)

**절대 건드리지 말 것**: `docs/presentation/**` 밖의 모든 파일.

## 디자인 기준 (`DESIGN.md` 7장 + 시안 3 딥 슬레이트 확정)
- 색 토큰(`:root`에 정확히 복사, 새 색 추가 금지):
  - `--bg: #FAFAFA;`
  - `--ink: #171717;`
  - `--accent: #1E3A5F;`
  - `--surface: color-mix(in srgb, var(--ink) 3%, var(--bg));` (`#F3F3F3`)
  - `--muted: color-mix(in srgb, var(--ink) 62%, var(--bg));` (`#6D6D6D`)
  - `--border: color-mix(in srgb, var(--ink) 12%, var(--bg));` (`#DFDFDF`)
- 글꼴: `../../src/app/fonts/PretendardVariable.woff2` 로컬 `@font-face`로 로드(외부 CDN/Google Fonts 호출 0건). `word-break: keep-all`, 숫자 칸에 `font-variant-numeric: tabular-nums`.
- 슬라이드 크기: `1280px × 720px` (16:9 가로, `@page { size: 1280px 720px; margin: 0; }`).
- 글자 크기 단계(`DESIGN.md` 7장 슬라이드 스케일 기준, 읽기 편한 여백 확보):
  - `H1`: `42px` (700)
  - `H2`: `30px` (700)
  - `H3`: `26px` (600)
  - `Body`: `24px` (400; 빽빽한 표 안은 `18px~21px` 범위로 가독성 유지)
  - `Small`: `21px` 이하 메타·쪽 번호·출처 표기
- **AI Slop 금지**: 둥근 회색 카드 박스, `01 / 02 / 03` 장식 번호, 대형 색깔 KPI 타일, 그라데이션, 그림자, 이모지, 본문 `→`·`·` 연쇄 금지. 정보 구분은 여백, 얇은 가로선(`1px solid var(--border)` / `--muted`), 가로선 표, `--accent`·`--muted`·`--ink` 3색 단순 가로 막대 비교만 사용한다.
- 하단 얇은 푸터에 섹션명과 `현재쪽 / 10`만 작게 둔다.

## 슬라이드 10쪽 구성 (총 7분, 5부 순서 고정)
1. **1쪽 — 표지**: 김재민 / AI 엔지니어, 백엔드 개발자 / 원티드 AI 네이티브 커리어 캠프 3차 포트폴리오 / 5부 시간 배분 목차(나는 누구인가 1분, Travill 2차 2분 30초, 사이트 제작 과정 1분, 받은 질문과 답변 1분, 다음 3주 1분 30초) / 연락(`jaemin886@gmail.com`, `github.com/KJM0424`)
2. **2쪽 — [나는 누구인가, 1분]**: 핵심 소개 2문장(`brand.md` 개편본), 나를 설명하는 단어 3개(측정, 직접 확인, 배포), 대표 역량 3개(`AI 결과 평가`, `백엔드와 실배포 확인`, `검증 중심 개발`)와 각 근거 한 줄 표
3. **3쪽 — [Travill 2차 (1/4): 문제, 2분 30초]**: 1차(MVP)의 한계 4가지가 2차의 문제가 된 대비 표(`content/cases/travill-v2.md` 근거)
4. **4쪽 — [Travill 2차 (2/4): 내 역할과 판단]**: 단순 SVG 또는 CSS 선으로 그린 3단 구조도(Next.js, FastAPI, Supabase Postgres와 Claude API — 본문 `→` 문자 남발 없이 깔끔한 블록과 선으로 연결), 핵심 판단(RLS 행 단위 접근 제어 허용 정책 없음, SHA-256 해시 토큰 `#k=`), 뺀 기능 5개 표
5. **5쪽 — [Travill 2차 (3/4): 과정, AI가 한 것과 내가 잡은 것]**: AI 몫(메인 세션 설계, 작업자 5명 병렬 구현, 자동 테스트) vs 본인이 결정·실환경에서 잡은 오류 5건(CORS preflight, PostgREST 500, 아이폰 송금 딥링크, `toss.me` 종료, 처음 보는 사람 검토 24건 중 22건 수정) 표
6. **6쪽 — [Travill 2차 (4/4): 결과와 배운 점]**: 영수증 인식 평가 표(배포 인식기 생성 13장 84.6%에서 92.3%, 사진 5장 100%), 첫 인식 지연 가로 막대 비교(`14.7초` `--muted` vs `5.8초` `--accent`, 60.5% 단축 수치 표기 전 반드시 계산 확인: `(14.7-5.8)/14.7`), 테스트(pytest 348개, vitest 67개)와 오류 코드 34개, 배운 점과 남은 한계(13장 기준 한계, 아이폰 확인 범위 등)
7. **7쪽 — [사이트를 어떻게 만들었나, 1분]**: 오케스트레이터와 Claude Code 병렬 위임(파일 소유권 분리, `CLAUDE.md`/`brand.md`/`DESIGN.md`) 구조, 직접 검수해 고친 사례 3건(1차 배포 AI slop 피드백 반영해 단일 컬럼 문서형 개편·3색 시안 실렌더 비교 후 시안 3 확정, 1440px 표 가림 CSS 수정, 원격 삭제 링크 사전 차단)
8. **8쪽 — [받은 질문과 답변, 1분]**: 실제 받은 피드백·검토 질문 3건과 반영 결과 표
   - 12/14 현직 백엔드 멘토링 "AI 결과는 평가(Evaluation)로 말하라" → 정답표·지연 실측 중심 구성으로 재정리
   - 12/14 멘토링 "배경을 모르는 사람이 한 번에 읽히게 쓰라" → 첫 등장 개발 용어 괄호 풀이, 한 문장 한 사실
   - AI 작성 코드에서 본인 몫 증명 질문 → 캠프 판정 `⭕ 0개` 솔직 표기, 설계·평가·실환경 검증 분리 및 최종 3주 핵심 모듈 직접 작성 계획
9. **9쪽 — [다음 3주 (1/2): 역량 매트릭스, 1분 30초]**: 타겟 공고 5개(애자일소다, 채널톡, 오픈서베이, 위시스트, 테이텀) 기준 역량 5개 판정 표(`⭕ 0`, `△ 3`, `❌ 2`). 매트릭스 판정 기호 `⭕`, `△`, `❌`만 허용
10. **10쪽 — [다음 3주 (2/2): 최종 프로젝트 3주 틀]**: 상단에 **`[주제 미정 — 확정 후 기입]`** 명시(주제를 절대 지어내거나 후보 1개를 확정처럼 쓰지 않는다!). 주제·문제·대상·성공 지표는 빈칸으로 두고, 채울 역량 칸(`❌ 2번 RAG·Vector DB`, `❌ 5번 파인튜닝·레드팀·보안`, `△ 1·3·4번`), 1~3주차 공통 틀(혼자 진행, 핵심 모듈 직접 작성 또는 PR 리뷰), 하단 연락처(`jaemin886@gmail.com`, `github.com/KJM0424`) 배치

## PDF 내보내기 및 전수 검증
`/opt/anaconda3/bin/python3` Playwright 스크립트로 아래를 모두 실행하고 확인한다(일회성 스크립트는 `docs/presentation/` 밖 임시 경로에서 실행하거나 정리해 불필요한 스크립트를 남기지 않는다):
1. `index.html`을 `file://`로 `1280x720` 뷰포트에서 열고 `document.fonts.ready` 대기 후 `Pretendard` 로드 여부 확인.
2. 10개 `.slide` 각각 `scrollHeight <= clientHeight + 2` 및 `scrollWidth <= clientWidth + 2` 확인. **하나라도 넘치면 CSS 여백이나 문구 길이를 줄인 뒤 다시 생성해 10장 전부 0 overflow로 통과시킨다.**
3. `page.pdf(path=".../docs/presentation/김재민_포트폴리오_발표.pdf", width="1280px", height="720px", print_background=True, prefer_css_page_size=True)`로 저장.
4. 생성된 PDF 페이지 수가 정확히 **10쪽**인지 확인(Python `pypdf`/`fitz` 또는 `pdfinfo` / 문자열 `/Type /Page` 카운트 중 있는 도구 사용).
5. 검수용 PNG 10장(`docs/presentation/slides/slide-01.png` ~ `slide-10.png`)을 각 `.slide` 요소 스크린샷으로 저장.
6. 자가 grep 확인: 키·토큰·전화번호·집 주소·타인 실명·멘토 실명·공개용(`jaemin886@gmail.com`) 외 다른 이메일·`HH:MM` AI 작업 시각·일 단위 미만 작업 표현·금지어·이모지(`⭕`·`△`·`❌` 판정 기호만 예외) **0건**.

## 지킬 규칙
- `CLAUDE.md` 3장 1~6번 전 규칙 준수. 숫자·사실은 읽은 원본 파일에 있는 것만 사용(지어내기 금지).
- 소유 파일 외 수정 금지, `git commit` 및 `git push` 금지.

## 보고 형식
1. 10쪽 슬라이드 목차 및 구성 요약
2. 폰트 로드, 10개 슬라이드 `scrollHeight`/`scrollWidth` overflow 검사표, PDF 페이지 수·파일 크기
3. 생성 파일 경로(`index.html`, PDF, `slides/slide-01~10.png`)
4. 자가 grep 검증 결과 및 주의/확인 사항

Placement: this machine (local), the user's workspace is local.
