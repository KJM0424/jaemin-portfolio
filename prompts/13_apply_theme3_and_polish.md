# T6-theme3-polish: 시안 3 딥 슬레이트 확정 적용 및 마감 정리

## 목표
사용자가 색 시안 **3번(딥 슬레이트 문서형)**을 확정했고, 최종 프로젝트 주제는 **아직 미정(빈칸 유지)**으로 두라고 지시했다. 확정 색을 `src/app/globals.css`와 `DESIGN.md`에 반영하고, 남은 사소한 정리 3건(`content/cases/travill-v1.md` 본문 화살표, `content/cases/final.md` 빈칸 정리, `docs/영상대본.md` 팔레트·날짜 위치 수정)을 마친 뒤 빌드 및 Playwright 검증·스크린샷 갱신을 끝낸다.

## 읽을 파일 (먼저 모두 읽을 것)
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/brand.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/DESIGN.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/src/app/globals.css`
- `/Users/woals/Desktop/취업준비/portfolio-site/src/components/ProjectList.tsx`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v1.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/final.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/영상대본.md`

## 만들/수정할 파일 (소유권)
- `/Users/woals/Desktop/취업준비/portfolio-site/DESIGN.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/src/app/globals.css`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/screenshots/**`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v1.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/final.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/영상대본.md`

**절대 건드리지 말 것**: `brand.md`, `docs/역량매트릭스_김재민.md`, `docs/최종기획_김재민.md`, `docs/위임로그/**`, `docs/ai-log.md`, `docs/presentation/**`, `README.md`, `content/cases/travill-v2.md`, `CLAUDE.md`, `prompts/**`, `submit/**`, `src/app/globals.css` 외 `src/**` 파일.

## 세부 지시

### 1. `src/app/globals.css`
- `:root` 색 3개를 **시안 3 딥 슬레이트 문서형**으로 바꾼다:
  - `--bg: #FAFAFA;`
  - `--ink: #171717;`
  - `--accent: #1E3A5F;`
- 바로 위 주석을 "시안 3 딥 슬레이트 문서형, 확정 적용"으로 갱신한다.
- 파생 규칙(`--surface`, `--muted`, `--border`)과 나머지 CSS 규칙은 바꾸지 않는다.

### 2. `DESIGN.md`
- 3행 문서 상태를 아래로 바꾼다:
  `> 문서 상태: 확정 (12/22 단일 컬럼 엔지니어링 문서형, 시안 3 딥 슬레이트 확정).`
- 2장 시안 제목을 갱신한다:
  - `### 시안 1. 딥 잉크 문서형 (후보안)`
  - `### 시안 2. 순수 흑백 모노크롬 (후보안)`
  - `### 시안 3. 딥 슬레이트 문서형 (확정 적용)`
- `시안 바꾸는 방법` 코드 블록 주석과 7장 적용 범위 표의 `시안 1 적용` / `고른 시안` 문구도 **시안 3 확정 적용** 기준으로 갱신한다.
- 기존 WCAG 대비율 표(수치 포함)와 레이아웃·크기·Do Not 내용은 그대로 유지한다.

### 3. `content/cases/travill-v1.md`
- ASCII 코드 블록 안의 화살표(44~47행, 64행)는 건드리지 않는다.
- 본문·소제목에 남은 `→` 3줄만 자연스러운 한국어로 풀어 쓴다:
  - 100행: `기획 질문 → 설계 문서 → 구현 계획 → TDD(...) → 브랜치 마무리 순서입니다.` → 화살표 없이 쉼표·조사를 써서 자연스럽게 풀어 쓴다(괄호 안 용어 풀이는 그대로 유지).
  - 113행: `### 인식 지시문 v1 → v2` → `### 인식 지시문 v1에서 v2로`
  - 170행: `(사진 정리 → AI 호출 → 형식 검증으로 이어지는 처리 순서)` → 화살표 없이 쉼표나 조사로 자연스럽게 풀어 쓴다.
- 숫자, 6개 `##` 제목, 링크, 나머지 문장은 절대 바꾸지 않는다.

### 4. `content/cases/final.md`
- 사용자 지시("최종프로젝트 주제 미정, 빈칸 유지")에 따라 주제를 절대 지어내지 않는다.
- Frontmatter:
  - `slug: final`
  - `title: 최종 프로젝트`
  - `subtitle: 역량 매트릭스 기반 3주 기획`
  - `period: "[주제 확정 후 기입]"`
  - `status: 준비 중`
  - `stack: []`
  - `summary: "[주제 확정 후 기입]"`
  - `links: []`
- 6개 `##` 제목(`문제`, `내 역할·판단`, `과정`, `결과`, `배운 점`, `링크`)은 그대로 유지한다.
  - `## 문제` 아래: `최종 프로젝트 주제는 아직 미정입니다. 역량 매트릭스 빈칸을 기준으로 주제를 확정한 뒤 기입 예정입니다.`
  - 나머지 5개 제목 아래: `주제 확정 후 기입 예정입니다.`

### 5. `docs/영상대본.md`
- 14행의 `팔레트 [색 시안 확정 후 기입 — 단일 컬럼 문서형 레이아웃]`을 `팔레트 시안 3 딥 슬레이트(#FAFAFA / #171717 / #1E3A5F, 단일 컬럼 문서형)`으로 교체한다.
- 35행의 ``각 줄 오른쪽의 `2026.12` → `2026.11` → `준비 중` 표시도 함께 지나간다``를 실제 화면(`src/components/ProjectList.tsx`)에 맞게 ``각 줄 왼쪽의 `2026.12`, `2026.11`, `준비 중` 표시도 함께 지나간다``로 수정한다.
- 순수 대본과 글자 수 표(738자)는 바꾸지 않는다.

### 6. 빌드 및 Playwright 검증
- 작업 디렉토리: `/Users/woals/Desktop/취업준비/portfolio-site`
- `npx tsc --noEmit && npm run lint && npm run build` 모두 exit 0 확인.
- `next start -p 3109`를 임시 백그라운드로 실행한 뒤 `/opt/anaconda3/bin/python3` Playwright로 확인:
  - 5개 경로(`/`, `/cases/travill-v1`, `/cases/travill-v2`, `/cases/final`, `/not-a-page`)를 `1440x900` 및 `390x844`로 점검.
  - 가로 넘침 0건(`document.documentElement.scrollWidth <= window.innerWidth`), 콘솔 에러 0건(`/not-a-page` 자체 404 문서 응답 제외), `/not-a-page` HTTP 404 및 `없는 주소입니다` 한국어 안내 확인.
  - `getComputedStyle(document.body).backgroundColor`가 `rgb(250, 250, 250)`(`#FAFAFA`)인지, `accent` 링크 색이 `rgb(30, 58, 95)`(`#1E3A5F`)인지, Pretendard 글꼴이 로드됐는지 확인.
  - 스크린샷 6장 갱신·저장(full_page=True):
    - `docs/screenshots/desktop-home-1440.png`
    - `docs/screenshots/mobile-home-390.png`
    - `docs/screenshots/desktop-v2-1440.png`
    - `docs/screenshots/mobile-v2-390.png`
    - `docs/screenshots/desktop-404-1440.png`
    - `docs/screenshots/desktop-final-1440.png`
  - 검증이 끝나면 반드시 임시 `next start` 프로세스를 종료하고 `3109` 포트가 닫힌 것을 확인한다.
- 기존 `preview-theme-*.png` 3장은 건드리지 않는다(비교 이력으로 유지).

## 지킬 규칙
- `CLAUDE.md` 3장 1~6번 전 규칙 준수(실제 AI 사용 시각·작업 소요 시간 0건, 금지어·이모지·타인 실명·전화번호·집 주소·키 0건).
- 소유 파일 외 수정 금지, `git commit` 및 `git push` 금지.

## 완료 기준
- `npx tsc --noEmit`, `npm run lint`, `npm run build` exit 0.
- Playwright 5개 경로 검증 통과(`rgb(250, 250, 250)` 배경, `rgb(30, 58, 95)` 링크, Pretendard 로드, 넘침 0건, HTTP 404).
- 스크린샷 6장 저장 완료 및 포트 3109 종료 확인.
- 자가 grep(민감정보·타인 실명·전화번호·금지어·AI 작업 시각·이모지) CLEAN (`jaemin886@gmail.com` 외 이메일 0건, `travill-v1.md` ASCII 코드 블록 외 `→` 0건).

## 보고 형식
1. 수정 파일별 변경 요약
2. `tsc`·`lint`·`build` 및 Playwright 검증 표(배경색·링크색·폰트·넘침·콘솔·HTTP 상태)
3. 저장한 스크린샷 6장 경로와 포트 3109 해제 확인 결과
4. 자가 grep 결과 및 남은 특이사항

Placement: this machine (local), the user's workspace is local.
