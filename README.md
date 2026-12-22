# 김재민 포트폴리오 사이트

원티드 AI 네이티브 커리어 캠프 3차 프로젝트입니다. 새 서비스가 아니라 김재민(AI 엔지니어 · 백엔드 개발자)의 포트폴리오 사이트 1개와 제출 문서를 만들었습니다. 1차·2차 프로젝트로 만든 여행 정산 서비스 Travill을 케이스 2개로 정리했습니다.

- GitHub Public 레포: https://github.com/KJM0424/jaemin-portfolio
- 배포 주소: https://jaemin-portfolio-omega.vercel.app
- 디자인 확정: 시안 3 딥 슬레이트(`#FAFAFA` / `#171717` / `#1E3A5F`), 760px 단일 컬럼 문서형, Pretendard 로컬 로드
- 기술: Next.js(App Router), TypeScript, Tailwind CSS, Vercel 배포

## 1. 문서 링크

| 문서 | 내용 |
|---|---|
| [`brand.md`](brand.md) | 한 줄 소개, 대표 역량 3개와 근거, 말투 규칙 |
| [`DESIGN.md`](DESIGN.md) | 색 3개, 글꼴, 글자 크기 단계, 여백, 하지 말 것 |
| [`content/cases/travill-v1.md`](content/cases/travill-v1.md) | 케이스 1. Travill 1차: 처음 사용자 문제와 MVP 범위 판단 |
| [`content/cases/travill-v2.md`](content/cases/travill-v2.md) | 케이스 2. Travill 2차: 1차의 한계와 다시 설계한 결과 |
| [`docs/역량매트릭스_김재민.md`](docs/역량매트릭스_김재민.md) | 타겟 공고 5개 기준 역량 매트릭스와 최종 프로젝트 후보 3안 |
| [`docs/최종기획_김재민.md`](docs/최종기획_김재민.md) | 최종 프로젝트 기획 1장. RAG와 평가 방향의 임시 주제(확정 전) |
| [`docs/위임로그/김재민.md`](docs/위임로그/김재민.md) | 위임 로그 6칸(목표, 프롬프트, 결과, 검증, 수정, 배운 점) |
| [`docs/영상대본.md`](docs/영상대본.md) | 시연 영상 대본(첫 화면, 케이스, 휴대폰 화면) |
| [`docs/presentation/김재민_포트폴리오_발표.pdf`](docs/presentation/김재민_포트폴리오_발표.pdf) | 7분 발표 자료 PDF |
| [`docs/ai-log.md`](docs/ai-log.md) | 위임할 때마다 남긴 원본 기록 |
| [`prompts/`](prompts/) | 오케스트레이터 원본 프롬프트와 작업자별 위임 프롬프트 |
| [`CLAUDE.md`](CLAUDE.md) | 모든 작업자가 먼저 읽는 공통 규칙 |
| [`submit/`](submit/) | Google Drive 업로드용 사본 |

## 2. 만든 방법

사람이 정한 기획 원본([`prompts/00_오케스트레이터.md`](prompts/00_오케스트레이터.md))을 오케스트레이터 세션에 주고, 오케스트레이터가 작업을 나눠 Claude Code 작업자에게 맡겼습니다.

| 구성 | 하는 일 |
|---|---|
| 오케스트레이터 | 계획, 작업 분해, 병렬 위임, 결과 직접 검증, 병합. 위임할 때마다 `docs/ai-log.md`와 `prompts/`에 기록 |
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
| `docs/역량매트릭스_김재민.md` | 역량 매트릭스와 최종 프로젝트 후보 3안 |
| `docs/최종기획_김재민.md` | 최종 프로젝트 기획 1장(임시 주제, 확정 전) |
| `docs/위임로그/김재민.md` | 위임 로그 6칸 |
| `docs/영상대본.md` | 시연 영상 대본 |
| `docs/presentation/` | 7분 발표 자료(HTML 원본과 PDF) |
| `docs/screenshots/` | 1440px·390px·404 검증 캡처와 3색 시안 캡처 |
| `docs/ai-log.md` | 위임 원본 기록(오케스트레이터만 갱신) |
| `prompts/` | `00_오케스트레이터.md`와 작업자별 위임 프롬프트 |
| `submit/` | Google Drive 업로드용 사본. 역량매트릭스·최종기획 파일명에는 "발표"를 넣지 않음 |

## 5. AI 사용 지도

"만든 도구"의 작업자는 모두 Claude Code(`claude-opus-5-5`)입니다. 작업 ID는 [`docs/ai-log.md`](docs/ai-log.md)의 위임 기록과 같습니다. `submit/` 정리(`T7-submit-pack`)와 날짜 표기 정리(`T8`, `T9`)까지 오케스트레이터 검증을 마쳤고, 화면 테스트 수 정정과 최종 프로젝트 임시 주제 작성(`T10`)을 반영했습니다.

| 부분 | 만든 도구 | 쓴 프롬프트·스킬 | 사람이 결정한 것 |
|---|---|---|---|
| 공통 규칙 (`CLAUDE.md`) | `T0-1` 완료. Claude Code 작업자 초안, 오케스트레이터 전문 대조 | [`01_claude_md.md`](prompts/01_claude_md.md) | 지켜야 할 규칙 5개와 케이스 6단계 형식(기획 원본에 직접 적음) |
| AI 사용 시각 제거 규칙 | `T0-fix` 완료. Claude Code 작업자 수정, 오케스트레이터 `git diff` 대조 | [`07_remove_ai_times.md`](prompts/07_remove_ai_times.md) | 실제 AI 사용 시각·작업 시간을 모든 문서에서 빼고 앞으로도 넣지 않기 |
| 사이트 뼈대 (`src/`) | `T0-2` 완료. Claude Code 작업자 구축, 오케스트레이터 빌드 직접 실행 | [`02_site_skeleton.md`](prompts/02_site_skeleton.md) | Next.js · Vercel 사용, 첫 화면 구성(이름, 직군, 소개, 대표 역량 3개) |
| 브랜드 · 디자인 기준 (`brand.md`, `DESIGN.md`) | `T1-1` 완료. Claude Code 작업자 초안(한 줄 소개 2안, 팔레트 2안 제안) | [`03_brand_design.md`](prompts/03_brand_design.md) | 한 줄 소개 A안, 대표 역량 3개, 글꼴 Pretendard 로컬 로드 |
| 확정 디자인 사이트 반영 (`src/`) | `T2-1` 완료. Claude Code 작업자 적용, 작업자가 1440px 캡처에서 표 가림 CSS 결함 발견·수정 | [`08_apply_brand_design_site.md`](prompts/08_apply_brand_design_site.md) | 결정 게이트 확정 값(한 줄 소개 A안, 대표 역량 3개, 글꼴, 케이스 숫자)을 사이트에 반영하기 |
| 단일 컬럼 개편 · 3색 시안 (`brand.md`, `DESIGN.md`, `src/`) | `T5-redesign` 완료. Claude Code 작업자 개편과 3색 시안 실렌더 캡처 | [`11_redesign_deslop.md`](prompts/11_redesign_deslop.md) | Vercel 1차 배포 화면을 보고 AI가 만든 티를 걷어내도록 지시, 3색 시안 비교 뒤 시안 3 딥 슬레이트(`#FAFAFA` / `#171717` / `#1E3A5F`) 확정 |
| 시안 3 적용 · 마감 정리 | `T6-theme3-polish` 완료. Claude Code 작업자 적용, 오케스트레이터 `git diff` 대조와 빌드 직접 실행 | [`13_apply_theme3_and_polish.md`](prompts/13_apply_theme3_and_polish.md) | 시안 3 딥 슬레이트 확정 |
| 케이스 2 (`content/cases/travill-v2.md`) | `T2-2` 완료. Claude Code 작업자 원고, 오케스트레이터 출처 26건 대조 | [`04_case_travill_v2.md`](prompts/04_case_travill_v2.md) | 1차와 2차를 버전별 케이스로 나누기, 케이스에 넣을 숫자 유지 |
| 케이스 1 (`content/cases/travill-v1.md`) | `T2-3` 완료. Claude Code 작업자 원고, 오케스트레이터 출처 24건 대조 | [`05_case_travill_v1.md`](prompts/05_case_travill_v1.md) | 케이스 숫자 유지, 1차 발표 자료 PDF 링크 제외 |
| 역량 매트릭스 (`docs/역량매트릭스_김재민.md`) | `T3-1` 완료. Claude Code 작업자 작성. 공고 목록은 오케스트레이터가 공개 Notion 트래커에서 정리 | [`06_competency_matrix.md`](prompts/06_competency_matrix.md) | 공고 출처로 본인 Notion 지원 현황 트래커 지정 |
| 이력서 기준 문서 동기화 | `T5-resume-sync` 완료. Claude Code 작업자가 매트릭스 보조 근거와 영상 대본을 맞춤 | [`12_resume_sync_docs.md`](prompts/12_resume_sync_docs.md) | 최신 피드백 반영 이력서를 기준 자료로 지정 |
| README · 위임 로그 | `T4-1` 완료. `T6-docs-final` 갱신 완료 | [`09_readme_delegation_log.md`](prompts/09_readme_delegation_log.md), [`14_final_plan_readme_log.md`](prompts/14_final_plan_readme_log.md) | AI 사용 지도 4열과 위임 로그 6칸 형식(기획 원본에 직접 적음) |
| 시연 영상 대본 (`docs/영상대본.md`) | `T4-3` 완료. Claude Code 작업자 작성 | [`10_demo_script.md`](prompts/10_demo_script.md) | 첫 화면, 케이스, 휴대폰 화면 순서. 녹화는 본인이 직접 |
| 발표 자료 PDF (`docs/presentation/`) | `T6-presentation-pdf` 완료. Claude Code 작업자 제작, 오케스트레이터 슬라이드 10장 육안 확인 | [`15_presentation_pdf.md`](prompts/15_presentation_pdf.md) | 7분 구성(기획 원본에 직접 적음), 시안 3 딥 슬레이트 |
| 최종 프로젝트 기획 (`docs/최종기획_김재민.md`) | `T10` Claude Code 작업자 작성(`T6-docs-final` 빈칸 양식에 임시 주제를 채움) | [`14_final_plan_readme_log.md`](prompts/14_final_plan_readme_log.md), [`21_final_plan_site.md`](prompts/21_final_plan_site.md) | RAG와 평가 방향으로 일단 임시 작성하기. 주제 확정과 진행은 본인 |
| 제출 사본 정리 (`submit/`) | `T7-submit-pack` 완료. 오케스트레이터가 원본과 사본의 바이트 일치를 확인 | [`16_submit_package.md`](prompts/16_submit_package.md) | 제출 파일 구성과 파일명 규칙(역량매트릭스·최종기획에 "발표" 미포함), Google Drive 업로드는 본인이 직접 |
| 날짜 표기 정리 (`brand.md`, `DESIGN.md`, 역량매트릭스, 발표 자료) | `T8`·`T9` 완료. Claude Code 작업자 2명이 달력 날짜를 모두 지웠다가, 사용자 정정 뒤 준비 진행 날짜만 지운 상태로 되돌림. 오케스트레이터가 `git diff`로 남은 줄을 한 줄씩 확인 | [`17_strip_dates_docs_site.md`](prompts/17_strip_dates_docs_site.md), [`18_strip_dates_presentation.md`](prompts/18_strip_dates_presentation.md), [`19_date_scope_docs_site.md`](prompts/19_date_scope_docs_site.md), [`20_date_scope_presentation.md`](prompts/20_date_scope_presentation.md) | 지울 날짜의 범위. 3차 준비 진행 날짜만 지우고 프로젝트 기간, 서비스 종료일, 공고 마감일은 남기기 |
| 화면 테스트 수 정정 (67 → 73) | `T10`. 오케스트레이터가 Travill 2차 레포에서 `npx vitest run`을 직접 돌려 73개 통과를 확인, Claude Code 작업자가 6곳 수정 | [`21_final_plan_site.md`](prompts/21_final_plan_site.md), [`23_presentation_final_topic.md`](prompts/23_presentation_final_topic.md) | 케이스 숫자를 실행 결과에 맞추기 |

- [`docs/ai-log.md`](docs/ai-log.md)에는 작업마다 준 프롬프트 파일을 기록했습니다. 작업자별 스킬 사용은 기록하지 않아서 표에 적지 않았습니다.
- 검증을 마친 작업은 위임 로그에 옮겼습니다(검증 완료 17건). 날짜 표기 정리(`T8`, `T9`)와 화면 테스트 수 정정(`T10`)까지 반영했습니다.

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
| 준비 진행 날짜 | 문서 작성일, 개편 날짜처럼 이 포트폴리오를 준비한 날짜를 넣지 않음(`CLAUDE.md` 3장 7번). 프로젝트 기간과 서비스 종료일 같은 날짜는 예외 |
| 낡은 근거 | 원본 문서끼리 값이 다르면 실행 결과를 우선함(화면 테스트 67 → 73 정정 사례) |

```bash
grep -rnEi "sk-|api[_-]?key|secret|token|01[0-9]-?[0-9]{3,4}-?[0-9]{4}" \
  --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=.next .
```

- 원격 푸시, Vercel 배포는 계정이 필요한 단계라서 사람이 직접 실행합니다.
