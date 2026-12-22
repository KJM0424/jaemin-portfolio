# T0-2: Next.js 포트폴리오 사이트 뼈대 구축

## 목표
`/Users/woals/Desktop/취업준비/portfolio-site/`에 Vercel 배포 가능한 Next.js(App Router, TypeScript, Tailwind CSS) 포트폴리오 사이트 뼈대를 구축한다. 이후 `brand.md`·`DESIGN.md` 확정 값과 `content/cases/*.md` 실제 원고를 최소 수정으로 갈아 끼울 수 있게 설계한다.

## 읽을 파일 (모두 읽기 전용 참조)
- `/Users/woals/Desktop/취업준비/portfolio-site/prompts/00_오케스트레이터.md`
- 참고: 병렬 작업자 W1이 `CLAUDE.md`를 동시에 작성 중이므로 `CLAUDE.md`는 읽거나 수정하지 않는다.

## 만들/수정할 파일 (소유권)
`/Users/woals/Desktop/취업준비/portfolio-site/` 안의 다음 파일만 생성·수정한다:
- 설정 파일: `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`, `.gitignore`
- 앱 코드: `src/**` (App Router 페이지, 컴포넌트, 마크다운 로더, 데이터 스텁, CSS 토큰)
- 정적 파일: `public/**` (필요 시 기본 favicon/SVG 등)
- 케이스 템플릿 및 최소 스텁: `content/cases/_template.md`, `content/cases/travill-v1.md`, `content/cases/travill-v2.md`, `content/cases/final.md`

**절대 건드리지 말아야 할 경로**:
- `CLAUDE.md`, `prompts/**`, `docs/**`, `submit/**`, `brand.md`, `DESIGN.md`, `README.md`
- 상위 폴더 `/Users/woals/Desktop/취업준비/`의 기존 파일 전체

## 구현 요구사항
1. **비어 있지 않은 폴더 주의**
   - `/Users/woals/Desktop/취업준비/portfolio-site`에는 이미 `.git/`, `prompts/`, `docs/`, `content/`, `submit/`이 있다.
   - `create-next-app`을 이 폴더에 직접 실행하면 충돌로 실패할 수 있으므로, `package.json`과 설정 파일을 직접 작성한 뒤 `npm install`을 실행하거나 임시 디렉터리에서 생성 후 소유 파일만 복사한다.
   - 패키지 매니저는 `npm`만 사용한다(이 환경에 `pnpm` 없음. Node `v26.11.1`, npm `11.20.0`).
2. **의존성**
   - `next`, `react`, `react-dom`, `gray-matter`, `remark`, `remark-gfm`, `remark-html`, `tailwindcss`, `@tailwindcss/postcss`, `typescript`, `@types/node`, `@types/react`, `@types/react-dom` 등 가볍고 `npm run build` 안정성이 높은 최소 구성으로 설치한다.
   - ESLint를 둘 경우 Next.js 버전에 맞는 flat config로 설정한다.
3. **디자인 토큰 분리 (`src/app/globals.css`)**
   - 최상단에 `/* TODO: DESIGN.md 확정 후 토큰 값 교체 */` 주석을 둔다.
   - CSS 변수(`--bg`, `--surface`, `--ink`, `--muted`, `--accent`, `--border`, `--font-sans`, `--font-mono`)를 정의한다.
   - 임시 값은 절제된 중립 톤으로 **색 3개 이내**(배경 흰/밝은 회색, 본문 짙은 회색/먹색, 강조 1색)만 쓴다. 과한 그라데이션·네온·그림자 남발·화려한 애니메이션 금지.
   - `1440px` 데스크톱과 `390px` 모바일에서 가로 스크롤(`overflow-x`)이 생기지 않도록 한다.
4. **프로필·카피 데이터 분리 (`src/data/profile.ts`)**
   - 확인된 사실만 적는다: 이름 `김재민`, 직군 `AI 엔지니어 · 백엔드 개발자`, GitHub `https://github.com/KJM0424`.
   - 아직 사용자가 결정하지 않은 항목은 명백한 자리표시자로 둔다:
     - 한 줄 소개: `[brand.md 확정 후 입력]`
     - 대표 역량 3개: `[역량 1 — brand.md 확정 후 입력]`, `[역량 2 — brand.md 확정 후 입력]`, `[역량 3 — brand.md 확정 후 입력]`
     - 이메일: `[이메일 확인 필요]` (전화번호·집 주소·다른 이메일 추측 입력 절대 금지)
     - 소개(짧은 글 / 쓰는 도구 / AI를 어떻게 쓰는지): 각각 `[brand.md 확정 후 입력]` 자리표시자
5. **첫 화면 (`src/app/page.tsx`)**
   - 상단 간결한 내비게이션: 이름 링크(홈), `프로젝트`, `소개`, `연락`
   - **Hero**: 이름, 직군, 한 줄 소개, 대표 역량 3개
   - **프로젝트 카드 3칸** (`1440px` 3열, `390px` 1열 반응형 그리드):
     1. `Travill 1차` — 부제: `MVP 범위 판단 · Streamlit` → `/cases/travill-v1`
     2. `Travill 2차` — 부제: `실배포 정산 서비스 · Next.js + FastAPI + Supabase` → `/cases/travill-v2`
     3. `최종 프로젝트` — 상태 배지: `준비 중`, 부제: `역량 매트릭스 기반 3주 기획` → `/cases/final`
   - **소개(About)**: 짧은 글, 쓰는 도구, AI를 어떻게 쓰는지 3개 소구획
   - **연락(Contact)**: 이메일 자리표시자, GitHub 링크(`https://github.com/KJM0424`, `target="_blank" rel="noopener noreferrer"`)
   - 하단 간결한 푸터
6. **케이스 상세 파이프라인 (`src/lib/cases.ts`, `src/app/cases/[slug]/page.tsx`)**
   - `content/cases/`에서 `_`로 시작하는 파일(`_template.md`)을 제외한 `*.md` 파일을 읽어 `gray-matter`로 frontmatter(`slug`, `title`, `subtitle`, `period`, `status`, `stack`, `summary`, `links`)를 파싱하고, `remark` + `remark-gfm` + `remark-html`로 본문을 HTML 변환한다.
   - `generateStaticParams()`로 정적 페이지를 생성하고, 존재하지 않는 `slug`는 `notFound()` 호출.
   - 케이스 페이지에 고정 6단계 목차(`문제`, `내 역할·판단`, `과정`, `결과`, `배운 점`, `링크`) 안내와 마크다운 본문 타이포그래피(표 가로 스크롤래퍼, 코드블록, 인용문, 헤딩 간격, 링크 스타일) 적용.
   - 상단/하단에 첫 화면으로 돌아가기 및 다른 케이스 이동 링크 제공.
   - 스텁 파일(`content/cases/travill-v1.md`, `travill-v2.md`, `final.md`)에는 frontmatter와 고정 6단계 빈 헤더, `[본문 작성 예정]` 안내만 넣는다. **수치·성과·경험을 절대 지어내지 않는다.**
   - `content/cases/_template.md`에는 이후 케이스 작성자가 참고할 frontmatter 예시와 6단계 고정 구조를 적는다.
   - XSS 주의: 이 마크다운은 레포 내부 정적 파일만 렌더링하므로 명시적 주석으로 신뢰 경계를 표시한다.
7. **없는 주소 안내 페이지 (`src/app/not-found.tsx`)**
   - 한국어 404 안내 문구와 첫 화면(`/`)으로 돌아가는 링크를 제공한다.
8. **메타데이터 및 `.gitignore`**
   - `src/app/layout.tsx`에 `<html lang="ko">`, 적절한 기본 metadata 설정.
   - `.gitignore`에 `node_modules/`, `.next/`, `out/`, `.env*`, `.vercel/`, `.DS_Store`, `*.tsbuildinfo` 포함.

## 지킬 규칙
- 지어낸 숫자·경험·역할·타인 실명·전화번호·집 주소·키·토큰을 단 하나도 넣지 않는다.
- 이모지 남발 금지. 단정하고 깔끔한 한국어 UI 문구 사용.
- 소유 파일 외 절대 수정 금지.
- `git push` 금지.

## 완료 기준
- `/Users/woals/Desktop/취업준비/portfolio-site`에서 `npx tsc --noEmit` 통과 (exit 0).
- `/Users/woals/Desktop/취업준비/portfolio-site`에서 `npm run build` 통과 (exit 0), 빌드 결과에 `/`, `/cases/travill-v1`, `/cases/travill-v2`, `/cases/final`, `/_not-found` 정적 라우트 생성 확인.
- `content/cases/`의 스텁 파일에 지어낸 숫자가 없음 확인.
- `git -C /Users/woals/Desktop/취업준비/portfolio-site status --short` 확인 결과를 보고(병렬 작업자 `CLAUDE.md`는 건드리지 않음).

## 보고 형식
1. 생성한 주요 파일 목록과 폴더 구조 요약
2. 설치한 패키지 및 버전
3. `npx tsc --noEmit` / `npm run build` 실행 결과와 생성된 라우트 목록
4. `brand.md` · `DESIGN.md` 확정 후 교체할 정확한 파일·위치 포인트
5. 발견한 이슈나 주의사항(있으면)

Placement: this machine (local), the user's workspace is local.
