# 김재민 포트폴리오 사이트

원티드 AI 네이티브 커리어 캠프 3차 프로젝트입니다. 새 서비스가 아니라 김재민(AI 엔지니어 · 백엔드 개발자)의 포트폴리오 사이트 1개와 제출 문서를 만들었습니다. 1차·2차 프로젝트로 만든 여행 정산 서비스 Travill을 케이스 2개로 정리했습니다.

- 배포 주소: `[Vercel 배포 후 기입]`
- 기술: Next.js(App Router), TypeScript, Tailwind CSS, Vercel 배포 예정

## 1. 문서 링크

| 문서 | 내용 |
|---|---|
| [`brand.md`](brand.md) | 한 줄 소개, 대표 역량 3개와 근거, 말투 규칙 |
| [`DESIGN.md`](DESIGN.md) | 색 3개, 글꼴, 글자 크기 단계, 여백, 하지 말 것 |
| [`content/cases/travill-v1.md`](content/cases/travill-v1.md) | 케이스 1. Travill 1차: 처음 사용자 문제와 MVP 범위 판단 |
| [`content/cases/travill-v2.md`](content/cases/travill-v2.md) | 케이스 2. Travill 2차: 1차의 한계와 다시 설계한 결과 |
| [`docs/역량매트릭스_김재민.md`](docs/역량매트릭스_김재민.md) | 타겟 공고 5개 기준 역량 매트릭스와 최종 프로젝트 후보 3안 |
| [`docs/위임로그/김재민.md`](docs/위임로그/김재민.md) | 위임 로그 6칸(목표, 프롬프트, 결과, 검증, 수정, 배운 점) |
| [`docs/ai-log.md`](docs/ai-log.md) | 위임할 때마다 남긴 원본 기록 |
| [`prompts/`](prompts/) | 오케스트레이터 원본 프롬프트와 작업자별 위임 프롬프트 |
| [`CLAUDE.md`](CLAUDE.md) | 모든 작업자가 먼저 읽는 공통 규칙 |

## 2. 만든 방법

사람이 정한 기획 원본([`prompts/00_오케스트레이터.md`](prompts/00_오케스트레이터.md))을 오케스트레이터 세션에 주고, 오케스트레이터가 작업을 나눠 Claude Code 작업자에게 맡겼습니다.

| 구성 | 하는 일 |
|---|---|
| 오케스트레이터 | 계획 → 작업 분해 → 병렬 위임 → 결과 직접 검증 → 병합. 위임할 때마다 `docs/ai-log.md`와 `prompts/`에 기록 |
| Claude Code 작업자 (`claude-opus-5-5`) | 지시문에서 받은 소유 파일만 만들고 고침. 동시에 3명 이하로 돌림 |
| 결정 게이트 | 한 줄 소개, 대표 역량, 색과 글꼴, 케이스 숫자, 최종 프로젝트 주제, 계정이 필요한 단계는 제안만 하고 멈춤. 사람이 고른 뒤 진행 |

- 작업자끼리 같은 파일을 건드리지 않게 파일 소유권으로 나눴습니다. 케이스 원고는 `content/cases/*.md`로 떼어 사이트 코드 작업과 겹치지 않게 했습니다.
- 작업자는 이 대화를 볼 수 없어서 지시문마다 목표, 읽을 파일, 만들 파일, 지킬 규칙, 완료 기준, 보고 형식을 모두 적었습니다.
- 모델 참고: 사용자 지시에는 `Opus 5.6`으로 적혀 있었으나 Orca 설치 목록의 최신 Opus 모델이 `claude-opus-5-5`여서 이 모델로 실행했습니다.

## 3. 로컬 실행과 검증

```bash
npm install          # 의존성 설치
npm run dev          # 개발 서버 실행 (http://localhost:3000)
npx tsc --noEmit     # 타입 검사
npm run lint         # ESLint 검사
npm run build        # 배포용 빌드
```

## 4. 폴더 구조

`CLAUDE.md` 2장 기준입니다.

| 경로 | 내용 |
|---|---|
| `src/` | 사이트 코드(App Router, 컴포넌트, 마크다운 로더, 디자인 토큰, 프로필 데이터) |
| `content/cases/*.md` | 케이스 상세 원고. 사이트 코드 작업과 분리 |
| `brand.md`, `DESIGN.md` | 브랜드·디자인의 유일한 기준 |
| `docs/context/공고/` | 타겟 공고 본문 |
| `docs/context/자소서코치/` | 경험카드·지원정보 자리(이번 프로젝트에서는 비어 있음) |
| `docs/` | 역량 매트릭스, `위임로그/김재민.md`, `ai-log.md`. 최종 기획·발표 자료·영상 대본이 들어갈 자리 |
| `prompts/` | `00_오케스트레이터.md`와 작업자별 위임 프롬프트 |
| `submit/` | 드라이브 업로드용 사본(정리 예정) |

## 5. AI 사용 지도

"만든 도구"의 작업자는 모두 Claude Code(`claude-opus-5-5`)입니다. 작업 ID는 [`docs/ai-log.md`](docs/ai-log.md)의 위임 기록과 같습니다.

| 부분 | 만든 도구 | 쓴 프롬프트·스킬 | 사람이 결정한 것 |
|---|---|---|---|
| 공통 규칙 (`CLAUDE.md`) | `T0-1` Claude Code 작업자 초안, 오케스트레이터 전문 대조 | [`01_claude_md.md`](prompts/01_claude_md.md) | 지켜야 할 규칙 5개와 케이스 6단계 형식(기획 원본에 직접 적음) |
| 사이트 뼈대 · 디자인 적용 (`src/`) | `T0-2` 뼈대: Claude Code 작업자. `T2-1` 확정 디자인 적용: 진행 중 | [`02_site_skeleton.md`](prompts/02_site_skeleton.md), [`08_apply_brand_design_site.md`](prompts/08_apply_brand_design_site.md) | Next.js · Vercel 사용, 첫 화면 구성(이름, 직군, 한 줄 소개, 대표 역량 3개), 테크 기업 블로그 계열의 깔끔한 디자인 방향 |
| 브랜드 · 디자인 기준 (`brand.md`, `DESIGN.md`) | `T1-1` Claude Code 작업자 초안(한 줄 소개 2안, 팔레트 2안 제안) | [`03_brand_design.md`](prompts/03_brand_design.md) | 한 줄 소개 A안, 대표 역량 3개, 팔레트 A안(`#FAFAF9` / `#18181B` / `#0F766E`), 글꼴 Pretendard 로컬 로드 |
| 케이스 2 (`content/cases/travill-v2.md`) | `T2-2` Claude Code 작업자 원고, 오케스트레이터 출처 26건 대조 | [`04_case_travill_v2.md`](prompts/04_case_travill_v2.md) | 1차와 2차를 버전별 케이스로 나누기, 케이스에 넣을 숫자 유지 |
| 케이스 1 (`content/cases/travill-v1.md`) | `T2-3` Claude Code 작업자 원고, 오케스트레이터 출처 24건 대조 | [`05_case_travill_v1.md`](prompts/05_case_travill_v1.md) | 케이스 숫자 유지, 1차 발표 자료 PDF 링크 제외 |
| 역량 매트릭스 (`docs/역량매트릭스_김재민.md`) | `T3-1` Claude Code 작업자 작성. 공고 목록은 오케스트레이터가 공개 Notion 트래커에서 정리 | [`06_competency_matrix.md`](prompts/06_competency_matrix.md) | 공고 출처로 본인 Notion 지원 현황 트래커 지정, 최종 프로젝트 후보 중 선택(대기 중) |
| AI 사용 시각 제거 규칙 (`T0-fix`) | `T0-fix` Claude Code 작업자 수정, 오케스트레이터 `git diff` 대조 | [`07_remove_ai_times.md`](prompts/07_remove_ai_times.md) | 실제 AI 사용 시각·작업 시간을 모든 문서에서 빼고 앞으로도 넣지 않기 |
| README · 위임 로그 | `T4-1` Claude Code 작업자 작성. 오케스트레이터 검증 진행 중 | [`09_readme_delegation_log.md`](prompts/09_readme_delegation_log.md) | AI 사용 지도 4열과 위임 로그 6칸 형식(기획 원본에 직접 적음) |
| 시연 영상 대본 | `T4-3` Claude Code 작업자. 진행 중 | [`10_demo_script.md`](prompts/10_demo_script.md) | 첫 화면 → 케이스 → 휴대폰 화면 흐름, 녹화는 본인이 직접 |
| 최종 프로젝트 기획 | 대기 중 | 아직 없음(주제 확정 후 작성) | 주제 선택과 진행 모두 본인. 사용자 아이디어 대기 중 |

- [`docs/ai-log.md`](docs/ai-log.md)에는 작업마다 준 프롬프트 파일을 기록했습니다. 작업자별 스킬 사용은 기록하지 않아서 표에 적지 않았습니다.
- 진행 중인 작업(`T2-1`, `T4-1`, `T4-3`)은 검증이 끝나면 결과를 `docs/ai-log.md`와 위임 로그에 옮깁니다.

## 6. 검증과 공개 보안 원칙

이 레포는 Public으로 공개되기 때문에 병합 전에 아래를 확인합니다.

| 항목 | 확인 방법 |
|---|---|
| 케이스 숫자 | 원본 레포 `travel-bill-wanted1`, `travill`의 파일·커밋과 대조. 근거가 없으면 `[확인 필요]`로 비움 |
| 빌드 | `npx tsc --noEmit`, `npm run lint`, `npm run build` 통과 |
| 화면 | 1440px, 390px 가로 넘침과 없는 주소의 404 안내 페이지 |
| 민감정보 | 키, 토큰, `.env` 내용, 휴대폰 번호, 집 주소, 다른 사람 실명을 grep으로 찾고 걸린 줄은 하나씩 열어 확인 |
| 실제 AI 사용 시각 | HH:MM 형식 작업 시각과 일 단위 미만 작업 표현을 넣지 않음. 서비스 성능 수치와 프로젝트 월·일 단위 기간은 예외 |
| 사람 표기 | 팀원, 강사처럼 역할로만 씀 |

```bash
grep -rnEi "sk-|api[_-]?key|secret|token|01[0-9]-?[0-9]{3,4}-?[0-9]{4}" \
  --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=.next .
```

- 원격 푸시, Vercel 배포, 레포 공개 전환은 계정이 필요한 단계라서 사람이 직접 실행합니다.
