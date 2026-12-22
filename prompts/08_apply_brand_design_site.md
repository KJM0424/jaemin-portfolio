# T2-1: 확정 brand.md · DESIGN.md 사이트 반영 및 1440/390px·404 검증

## 목표
사용자가 확정한 `brand.md`(한 줄 소개 A안, 대표 역량 3개)와 `DESIGN.md`(팔레트 A안, Pretendard 로컬 로드)를 포트폴리오 사이트에 반영하고, `travill-v1.md`에서 실명 미확인 발표 PDF 링크를 뺀 뒤 `tsc`·`lint`·`build` 및 Playwright `1440px`·`390px`·`404` 스크린샷 검증까지 마쳐 첫 Vercel 배포 준비를 끝낸다.

## 읽을 파일 (읽기 전용 참고)
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/brand.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/DESIGN.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v1.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v2.md`
- `/Users/woals/orca/projects/travill/web/app/layout.tsx` (Pretendard `next/font/local` 설정 참고)

## 만들/수정할 파일 (소유권)
- `/Users/woals/Desktop/취업준비/portfolio-site/brand.md` (상태를 `확정`으로 바꾸고 A안·대표 역량 3개 확정 반영, `[사용자 선택: ...]` 제거)
- `/Users/woals/Desktop/취업준비/portfolio-site/DESIGN.md` (상태를 `확정`으로 바꾸고 팔레트 A안·글꼴 A안 확정 반영, `[사용자 선택: ...]` 제거)
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v1.md` (182줄 `- [1차 발표 자료 (PDF)](...)` 1줄만 삭제)
- `/Users/woals/Desktop/취업준비/portfolio-site/src/app/fonts/PretendardVariable.woff2` 및 `Pretendard-LICENSE.txt` (`/Users/woals/orca/projects/travill/web/app/fonts/`에서 복사)
- `/Users/woals/Desktop/취업준비/portfolio-site/src/**` (`layout.tsx`, `globals.css`, `page.tsx`, `cases/[slug]/page.tsx`, `not-found.tsx`, `components/**`, `data/profile.ts`, `data/projects.ts`)
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/screenshots/**` (검증 스크린샷 5장 저장)

**절대 건드리지 말 것**: `README.md`, `docs/위임로그/**`, `docs/영상대본.md`, `docs/ai-log.md`, `docs/역량매트릭스_김재민.md`, `content/cases/travill-v2.md`, `content/cases/final.md`, `CLAUDE.md`, `prompts/**`, `submit/**`.

## 구현 요구사항
1. **문서 확정 표시**
   - `brand.md`: 상단 문서 상태를 `확정 (한 줄 소개 A안, 대표 역량 3개 반영)`으로 고치고, 2장·4장의 `[사용자 선택: ...]` 문구를 확정 문구로 바꾼다. (한 줄 소개 B안은 백엔드 공고용 참고 문장으로만 표시해 둘 수 있다.)
   - `DESIGN.md`: 상단 문서 상태를 `확정 (팔레트 A안, Pretendard 로컬 로드 반영)`으로 고치고, 2장·3장의 `[사용자 선택: ...]` 문구를 확정 문구로 바꾼다.
2. **`travill-v1.md` 링크 1줄 제외**
   - `## 링크` 섹션에서 `- [1차 발표 자료 (PDF)](...)` 1줄만 삭제한다. 다른 문장과 숫자는 절대 건드리지 않는다.
3. **글꼴 (`next/font/local`)**
   - `/Users/woals/orca/projects/travill/web/app/fonts/PretendardVariable.woff2`와 `Pretendard-LICENSE.txt`를 `src/app/fonts/`로 복사한다.
   - `src/app/layout.tsx`에서 `localFont({ src: "./fonts/PretendardVariable.woff2", variable: "--font-pretendard", display: "swap", weight: "45 920" })`로 로드하고 `<html lang="ko" className={pretendard.variable}>`에 연결한다.
   - `metadata.description`을 확정된 한 줄 소개 A안으로 교체한다.
4. **디자인 토큰 (`src/app/globals.css`)**
   - 상단 `TODO` 주석 제거, 확정된 `DESIGN.md` 팔레트 A안 적용:
     - `--bg: #FAFAF9;`
     - `--ink: #18181B;`
     - `--accent: #0F766E;`
     - `--surface: color-mix(in srgb, var(--ink) 3%, var(--bg));`
     - `--muted: color-mix(in srgb, var(--ink) 62%, var(--bg));`
     - `--border: color-mix(in srgb, var(--ink) 12%, var(--bg));`
   - `--font-sans: var(--font-pretendard), "Pretendard", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", "Segoe UI", Roboto, sans-serif;`
   - `--font-mono: "JetBrains Mono", "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace;`
   - `DESIGN.md` 4장 7단계 Type Scale(H1 40px/32px, H2 28px/24px, H3 22px/20px, H4 18px/17px, Body 16px, Small 14px, Code 14px), 5장 간격(섹션 96px/64px, 제목 아래 32px/24px, 카드 패딩 24px/20px, 그리드 gap 24px/16px, 모서리 8px/6px/4px), 카드 hover는 `border-color 150ms`만 적용.
   - `.prose-case` 표 글자 크기를 `0.875rem`으로 맞추고 `font-variant-numeric: tabular-nums`를 적용한다.
   - 금지: 4번째 색, 그라데이션, 네온, 큰 그림자, 떠오르는 호버 애니메이션, 이모지, 퍼센트 막대, 다크 모드.
5. **프로필 · 첫 화면 (`src/data/profile.ts`, `src/data/projects.ts`, `src/app/page.tsx`, `src/components/**`)**
   - `profile.ts`에 `brand.md` 확정 값을 모두 반영:
     - `tagline`: `"AI가 낸 결과를 정답표로 재서 확인하고, 고친 뒤 다시 재서 서비스로 배포하는 개발자"`
     - `strengths`: 3개 대표 역량을 `{ title, detail }` 객체 배열(또는 읽기 좋은 구조)로 표시
       1. `AI 결과 평가(Evaluation)` — `영수증 13장 정답표로 v1·v2를 비교해 76.9%에서 92.3%로 올렸고, 2차 배포 인식기로 13장과 사진 5장을 다시 쟀습니다.`
       2. `백엔드 API 설계와 배포 서버 확인` — `FastAPI·Supabase RLS·#k= 토큰 해시 구조를 분리했고, 배포 서버에서 첫 인식 지연을 14.7초에서 5.8초로 줄였습니다.`
       3. `AI 작업 나누기와 검증 루프` — `5개 트랙으로 나눠 맡기고, AI 실수(1차 12건·2차 18건)와 CORS preflight 오류를 실제 환경에서 찾아 고쳤습니다.`
     - `email`: `"jaemin886@gmail.com"` (`mailto:` 링크 자동 활성화)
     - `about`:
       - 짧은 글: `brand.md` 6장 확정 문장 (A안 기준)
       - 쓰는 도구: `주력` / `함께 쓴 도구` 두 그룹으로 구조화해 표시 (프로젝트 근거 포함, `Redis`·`Kubernetes`·`협업` 단어 금지)
       - AI를 쓰는 방식: `1. 설계 → 2. 병렬 위임 → 3. 측정·대조 검증 → 4. 수정 루프` 4단계 표 또는 목록으로 구조화해 표시
   - `projects.ts`: 카드 3칸에 확인된 사실 요약과 핵심 수치 메타 반영
     - `Travill 1차`: `MVP 범위 판단 · Streamlit` / 핵심 지표 예: `생성 13장 76.9% → 92.3% · 테스트 404개`
     - `Travill 2차`: `실배포 정산 서비스 · Next.js + FastAPI + Supabase` / 핵심 지표 예: `첫 인식 14.7초 → 5.8초 · 테스트 348/67`
     - `최종 프로젝트`: 상태 배지 `준비 중` / 부제 `타겟 공고 역량 매트릭스 기반 3주 프로젝트 기획 중`
   - 첫 화면(`/`)과 케이스 상세(`/cases/travill-v1`, `/cases/travill-v2`)에 `[brand.md`, `[이메일`, `[역량`, `[본문 작성 예정]` 같은 미완성 자리표시자가 **0건**인지 확인한다(`final.md`만 준비 중 상태 유지).
   - `DESIGN.md`에 없는 임의 색(`#...`, Tailwind `bg-blue-*` 등)을 쓰지 않고 CSS 토큰(`bg-bg`, `bg-surface`, `text-ink`, `text-muted`, `text-accent`, `border-border`)만 쓴다.
6. **검증 및 스크린샷 (Playwright)**
   - `npx tsc --noEmit && npm run lint && npm run build` 모두 exit 0 확인.
   - `next start`를 임시 포트(예: `3107`)로 백그라운드 실행하고, `/opt/anaconda3/bin/python3` Playwright로 `1440x900` 및 `390x844`에서 `/`, `/cases/travill-v1`, `/cases/travill-v2`, `/cases/final`, `/not-a-page`(404)를 확인한다:
     - 모든 페이지 `document.documentElement.scrollWidth <= window.innerWidth` (가로 넘침 0건)
     - 콘솔 에러 0건, 깨진 내부 링크 0건
     - `/not-a-page` HTTP 상태 404 및 한국어 안내 표시 확인
     - 스크린샷 5장 저장 (`full_page=True` 권장, 단 너무 길면 home·404는 `full_page=True`, v2는 상단·핵심 결과 영역이 잘 보이게 `full_page=True`):
       - `docs/screenshots/desktop-home-1440.png`
       - `docs/screenshots/mobile-home-390.png`
       - `docs/screenshots/desktop-v2-1440.png`
       - `docs/screenshots/mobile-v2-390.png`
       - `docs/screenshots/desktop-404-1440.png`
     - 검증이 끝나면 반드시 임시 `next start` 프로세스를 종료(`kill`)하고 포트가 닫혔는지 확인한다!

## 지킬 규칙
- `CLAUDE.md` 3장 1~6번 전 규칙 준수(특히 실제 AI 사용 시각·작업 시간 0건, 금지어·추상어·이모지·타인 실명·전화번호·집 주소·키·토큰 0건).
- `git push` 금지. 소유 파일 외 수정 금지.

## 완료 기준
- `npx tsc --noEmit`, `npm run lint`, `npm run build` 모두 exit 0.
- Playwright 검증 통과(가로 넘침 0건, 콘솔 에러 0건, 404 확인, 미완성 자리표시자 0건 on `/`, `v1`, `v2`), 스크린샷 5장 생성.
- 민감정보·타인 실명·금지어·실제 AI 작업 시각 grep 0건 (`jaemin886@gmail.com`만 의도된 노출).

## 보고 형식
1. 수정·추가한 파일 요약 (`brand.md`, `DESIGN.md`, `travill-v1.md`, `src/**`, `docs/screenshots/**`)
2. `npx tsc --noEmit` / `npm run lint` / `npm run build` 결과
3. Playwright 검증 표(페이지 × 1440/390px 가로 넘침, HTTP 상태, 콘솔 에러, 내부 링크, 자리표시자 점검)
4. 자가 grep 검증 결과 및 발견한 이슈(있으면)

Placement: this machine (local), the user's workspace is local.
