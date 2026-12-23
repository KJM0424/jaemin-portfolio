# 김재민 포트폴리오 사이트

원티드 AI 네이티브 커리어 캠프 3차 프로젝트입니다. 새 서비스가 아니라 김재민(AI 엔지니어 · 백엔드 개발자)의 포트폴리오 사이트 1개와 제출 문서를 만들었습니다. 1차·2차 프로젝트로 만든 여행 정산 서비스 Travill을 케이스 2개로 정리했습니다.

- GitHub Public 레포: https://github.com/KJM0424/jaemin-portfolio
- 배포 주소: https://jaemin-portfolio-omega.vercel.app
- 디자인 확정: 시안 3 딥 슬레이트(`#FAFAFA` / `#171717` / `#1E3A5F`), Pretendard 로컬 로드, 폭 1120px의 내용이 먼저 읽히는 글 카드형 포트폴리오(4판)
- 기술: Next.js(App Router), TypeScript, Tailwind CSS, Vercel 배포

사이트 구성(4판):

- 첫 화면은 위에서부터 소개(이름, 직군, 한 줄 소개, 소개 문단. 이미지 없음), 대표 역량 3개, 프로젝트 글 카드 7개(캠프 프로젝트: Travill 2차, Travill 1차, 최종 프로젝트. 이전 프로젝트: CrewVoice, AI 스타트업 투자 평가 에이전트, RegTech Assistant, GCN-LSTM 로그 이상 탐지), 소개(작업 방식 문장, 쓰는 도구), 연락 순서입니다. 카드는 기간과 구분, 제목, 설명 한 문장, 목록 2줄, 태그, 링크로 짧게 적었습니다.
- 케이스 상세(`/cases/travill-v2`, `/cases/travill-v1`, `/cases/final`)는 제목, 요약, 기간, 기술 태그 아래에 실제 화면 캡처 한 장을 두고, 고정 6단계 본문과 목차, 다른 케이스 카드 2개로 이어집니다. 최종 프로젝트는 화면 캡처가 없습니다.
- 케이스 상세의 화면 캡처는 Travill 원본 레포의 실제 캡처 2장(2차 정산 화면, 1차 시작 화면)을 `public/images/`로 복사해 씁니다. 검증 캡처는 [`docs/screenshots/`](docs/screenshots/)에 있습니다: `desktop-home-1440.png`, `desktop-home-1440-fold.png`, `mobile-home-390.png`, `mobile-home-390-fold.png`, `desktop-v2-1440.png`, `mobile-v2-390.png`, `desktop-v1-1440.png`, `desktop-final-1440.png`, `desktop-404-1440.png`, 3색 시안 비교 `preview-theme-1-ink.png`, `preview-theme-2-mono.png`, `preview-theme-3-slate.png`.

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
| [`docs/presentation/김재민_포트폴리오_발표.pdf`](docs/presentation/김재민_포트폴리오_발표.pdf) | 7분 발표 자료 PDF 16:9 10쪽(나라는 브랜드, 포트폴리오를 이렇게 만든 이유, 다음 프로젝트 고민, 마무리) |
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
| `src/` | 사이트 코드(App Router, 컴포넌트, 마크다운 로더, 디자인 토큰, 프로필·프로젝트·화면 데이터) |
| `public/images/` | 케이스 상세에 쓰는 실제 화면 캡처(케이스마다 한 장, Travill 원본 레포에서 복사) |
| `content/cases/*.md` | 케이스 상세 원고. 사이트 코드 작업과 분리 |
| `brand.md`, `DESIGN.md` | 브랜드·디자인의 유일한 기준 |
| `docs/context/공고/` | 타겟 공고 본문 |
| `docs/context/자소서코치/` | 경험카드·지원정보 자리(이번 프로젝트에서는 비어 있음) |
| `docs/역량매트릭스_김재민.md` | 역량 매트릭스와 최종 프로젝트 후보 3안 |
| `docs/최종기획_김재민.md` | 최종 프로젝트 기획 1장(임시 주제, 확정 전) |
| `docs/위임로그/김재민.md` | 위임 로그 6칸 |
| `docs/영상대본.md` | 시연 영상 대본 |
| `docs/presentation/` | 7분 발표 자료 10쪽(HTML 원본, PDF, 쪽별 PNG) |
| `docs/screenshots/` | 1440px·390px 첫 화면 전체와 스크롤 전 화면, 케이스·404 검증 캡처, 3색 시안 캡처 |
| `docs/ai-log.md` | 위임 원본 기록(오케스트레이터만 갱신) |
| `prompts/` | `00_오케스트레이터.md`와 작업자별 위임 프롬프트 |
| `submit/` | Google Drive 업로드용 사본. 역량매트릭스·최종기획 파일명에는 "발표"를 넣지 않음 |

## 5. AI 사용 지도

"만든 도구"의 작업자는 모두 Claude Code(`claude-opus-5-5`)입니다. 작업 ID는 [`docs/ai-log.md`](docs/ai-log.md)의 위임 기록과 같습니다. `submit/` 정리(`T7-submit-pack`), 화면 테스트 수 정정과 최종 프로젝트 임시 주제 작성(`T10`), 사이트 개편(`T11-site`, `T12-site`), 발표 자료 재구성(`T11-presentation`, `T12-presentation`)을 반영했습니다.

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
| 화면 테스트 수 정정 (67 → 73) | `T10`. 오케스트레이터가 Travill 2차 레포에서 `npx vitest run`을 직접 돌려 73개 통과를 확인, Claude Code 작업자가 6곳 수정 | [`21_final_plan_site.md`](prompts/21_final_plan_site.md), [`23_presentation_final_topic.md`](prompts/23_presentation_final_topic.md) | 케이스 숫자를 실행 결과에 맞추기 |
| 사이트 개편 (`src/`, `public/images/`) | `T11-site`, `T12-site` 완료. Claude Code 작업자가 3판에서 실제 화면 캡처와 큰 프로젝트 카드, 이전 프로젝트 카드를 넣었고, 작업자가 이미지 생성 도구로 만든 그림과 계좌번호가 보이는 화면을 걸러 냄. 4판에서 첫 화면 캡처를 모두 빼고 프로젝트 글 카드 7개로 줄임(첫 화면 높이 1440px에서 5,043px에서 2,985px로). 케이스 상세 이미지는 한 장씩. 오케스트레이터가 빌드, 1440 첫 화면 조건, 카드 문장 대조를 확인 | [`24_site_portfolio_redesign.md`](prompts/24_site_portfolio_redesign.md), [`29_site_compact_v4.md`](prompts/29_site_compact_v4.md) | 문서형 화면이 이력서처럼 보인다는 판단, 화면 캡처를 넣은 판이 길고 작동 화면이 앞선다는 판단, 내용이 먼저 읽히게 짧게 줄이라는 지시 |
| 발표 자료 재구성 (`docs/presentation/`) | `T11-presentation`, `T12-presentation`. Claude Code 작업자가 Travill 서비스 설명을 빼고 11쪽으로 다시 쓴 뒤, 사용자가 정한 흐름의 10쪽(표지, 나라는 브랜드, 포트폴리오를 이렇게 만든 이유 3쪽, 다음 프로젝트 고민 4쪽, 마무리)으로 다시 씀. 오케스트레이터가 쪽별 PNG를 확인 | [`25_presentation_brand_story.md`](prompts/25_presentation_brand_story.md), [`27_presentation_reexport.md`](prompts/27_presentation_reexport.md), [`30_presentation_next_project_story.md`](prompts/30_presentation_next_project_story.md), [`32_presentation_reexport_v4.md`](prompts/32_presentation_reexport_v4.md) | 서비스 설명을 빼라는 지시, 포트폴리오는 내용 중심으로 깔끔하게만 만들었고 대신 다음 프로젝트 주제를 고민했다는 발표 흐름 |

- [`docs/ai-log.md`](docs/ai-log.md)에는 작업마다 준 프롬프트 파일을 기록했습니다. 작업자별 스킬 사용은 기록하지 않아서 표에 적지 않았습니다.
- 검증을 마친 작업은 위임 로그에 옮겼습니다(검증 완료 18건). 사이트 개편(`T11-site`, `T12-site`)과 발표 자료 재구성(`T11-presentation`, `T12-presentation`)까지 반영했습니다.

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
| 낡은 근거 | 원본 문서끼리 값이 다르면 실행 결과를 우선함(화면 테스트 67 → 73 정정 사례) |
| 화면 캡처 | 실제 화면 캡처만 쓰고 한 장씩 열어 확인함. 이미지 생성 도구로 만든 그림, 계좌번호나 예금주가 보이는 화면, 스크롤 중에 찍혀 위쪽이 잘린 화면은 뺌 |

```bash
grep -rnEi "sk-|api[_-]?key|secret|token|01[0-9]-?[0-9]{3,4}-?[0-9]{4}" \
  --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=.next .
```

- 원격 푸시, Vercel 배포는 계정이 필요한 단계라서 사람이 직접 실행합니다.
