# AI 활용 및 위임 기록 (ai-log)

> 원칙: 위임할 때마다 목표, 준 프롬프트, 결과, 무엇과 대조해 검증했는지, 고친 것을 그때그때 기록한다. 나중에 지어 쓰지 않는다.
> 규칙: 사용자 지시에 따라 실제 AI 사용 시각·작업 소요 시간은 적지 않는다.
> 오케스트레이터 원본 프롬프트: [`prompts/00_오케스트레이터.md`](../prompts/00_오케스트레이터.md)
> 모델 참고: 사용자 지시에는 `Opus 5.6`으로 적혀 있었으나, Orca 설치 목록(`orca agent models`)의 최신 Claude Opus 모델이 `claude-opus-5-5`여서 `claude-opus-5-5`로 위임한다.

## Run 정보
- Run ID: `run_6681378f082e`
- 목표: 원티드 AI 네이티브 커리어 캠프 3차 프로젝트(김재민 포트폴리오 사이트 및 제출 문서)

## 위임 기록

| 작업 ID | 담당 / Dispatch ID | 목표 | 준 프롬프트 | 결과 | 무엇과 대조해 검증했는지 | 고친 것 | 위임 로그 후보 |
|---|---|---|---|---|---|---|---|
| T0-1 | Claude Code (`claude-opus-5-5`) / `ctx_35572d34dd1e` (`task_7d25e6775a32`) | 프로젝트 공통 규칙 `CLAUDE.md` 작성 | [`prompts/01_claude_md.md`](../prompts/01_claude_md.md) | `CLAUDE.md` 작성 완료 (108줄, 7개 섹션) | `prompts/00_오케스트레이터.md`·`01_claude_md.md`와 전문 대조(필수 규칙 5개, 말투 금지어, 케이스 6단계, 소유권, 결정 게이트 4종 모두 확인), 전화번호·키·타인 실명·이메일 grep 0건(CLEAN) 직접 확인 | 없음 | 아니오 |
| T0-2 | Claude Code (`claude-opus-5-5`) / `ctx_4be9540dec1b` (`task_09c79a6108df`) | Next.js 포트폴리오 사이트 뼈대 구축 | [`prompts/02_site_skeleton.md`](../prompts/02_site_skeleton.md) | Next.js 16.5.3 + Tailwind 4 + TypeScript 6.0.3 뼈대 완성(토큰 `globals.css`, `profile.ts`, `projects.ts`, remark 마크다운 로더, `/cases/[slug]`, 404, 스텁 4개) | 오케스트레이터 직접 확인: `npx tsc --noEmit`·`npm run lint`·`npm run build` 모두 exit 0(정적 라우트 5개 확인), 키·전화번호·타인 실명·이메일 grep CLEAN, 작업자 헤드리스 Chrome 1440·390px 가로 넘침 0건 및 XSS sanitize 확인 | 없음 | 아니오 |
| T1-1 | Claude Code (`claude-opus-5-5`) / `ctx_202fcb24d75b` (`task_eaf50a1710d8`) | `brand.md`·`DESIGN.md` 초안 제안 | [`prompts/03_brand_design.md`](../prompts/03_brand_design.md) | `brand.md`(151줄)·`DESIGN.md`(200줄) 초안 완료(한 줄 소개 A/B, 단어 3, 역량 3+근거, About 초안, 팔레트 A/B WCAG AA 대비율 계산, 7단계 타이포, 여백·Do Not) | 오케스트레이터 직접 확인: `brand.md`·`DESIGN.md` 전문 대조, 민감정보·타인 실명·전화번호 grep CLEAN, 사실원장 금지표현 미혼입 확인. 교차참조 오기 1건(`DESIGN.md` 7장→6장) 및 AI 작업 시각 참조 1건 발견 | `T0-fix`로 일괄 수정 위임 | 아니오 |
| T2-2 | Claude Code (`claude-opus-5-5`) / `ctx_4383417ad4d0` (`task_b952297cc406`) | 케이스 2 (`Travill 2차`) 작성 | [`prompts/04_case_travill_v2.md`](../prompts/04_case_travill_v2.md) | `content/cases/travill-v2.md`(195줄) 완성 — 고정 6단계, AI/사람 분리 표, 실제 환경 오류 5건, 1차 대비 표, 평가·지연·AppError(11종·34코드)·테스트(348/67)·한계 7개 정리 | 오케스트레이터 직접 확인: 원고 전문·출처표 26건 대조, 6단계 h2 일치·개발 용어 괄호 풀이 확인, `travill-v1.md`와 중복 문장 0건, `tsc`·`lint`·`npm run build` 통과, 민감정보·타인 실명 grep CLEAN | 작업자 자가 대조 중 근거 없는 이유 5곳 정정·주체 분리. `하루 동안`·`(하루)` 표현은 `T0-fix`로 제거 위임 | 예(사실 검증·주체 구분) |
| T2-3 | Claude Code (`claude-opus-5-5`) / `ctx_b8317a11cef0` (`task_ec1836408d8a`) | 케이스 1 (`Travill 1차`) 작성 | [`prompts/05_case_travill_v1.md`](../prompts/05_case_travill_v1.md) | `content/cases/travill-v1.md`(186줄) 완성 — 고정 6단계, 3일 MVP 범위 판단, `core`/`ui` 분리 구조도, v1→v2 평가표(76.9%→92.3%), 테스트 404개·이상 입력 8종·실패 7종, 2차 문제로 이어지는 한계 3개 | 오케스트레이터 직접 확인: 원고 전문·출처표 24건 대조, 작업자 원본 레포 `pytest` 404 passed·`ruff` 재실행 확인, `travill-v2.md`와 중복 문장 0건, `tsc`·`lint`·`npm run build` 통과, 민감정보·타인 실명 grep CLEAN | 원격 main에서 `프롬프트.md` 삭제를 발견해 깨질 링크를 `prompts/v1.md`·`v2.md`(HTTP 200)로 교체 | 예(원격 삭제 링크 사전 차단) |
| T3-1 | Claude Code (`claude-opus-5-5`) / `ctx_0764cddfb279` (`task_b513a3812549`) | 역량 매트릭스 및 최종 프로젝트 후보 3안 작성 | [`prompts/06_competency_matrix.md`](../prompts/06_competency_matrix.md) | `docs/역량매트릭스_김재민.md`(154줄) 완성 — Notion 상위 5개 공고 URL·근거, 역량 5개(`⭕` 0 · `△` 3 · `❌` 2) 판정, 최종 프로젝트 후보 3안 도출 | 오케스트레이터 직접 확인: `notion_top5_jobs.md` 5개 URL 일치, 캠프/이전 프로젝트 구분 및 AI 작성 솔직 판정 확인, 민감정보·타인 실명·통근·AI 사용 시각 grep CLEAN | 없음 | 예(AI 작성 코드 솔직 판정·마감일 기반 후보 선별) |
| T0-fix | Claude Code (`claude-opus-5-5`) / `ctx_0ee3457b69f7` (`task_148e024b488b`) | 실제 AI 사용 시각 제거 규칙 반영(`CLAUDE.md`·`brand.md`·`travill-v2.md`) | [`prompts/07_remove_ai_times.md`](../prompts/07_remove_ai_times.md) | `CLAUDE.md` 3장에 6번 규칙(실제 AI 사용 시각·작업 시간 금지) 추가, `brand.md` 장 번호(`7장→6장`)·`02:39 행` 수정, `travill-v2.md` `period` `2026.12` 및 `하루 동안` 제거 | 오케스트레이터 직접 `git diff` 대조 확인(서비스 성능 수치 `14.7초→5.8초` 보존, 실제 AI 작업 시각 0건) | 없음 | 예(사용자 피드백 반영·규칙화) |
| T2-1 | Claude Code (`claude-opus-5-5`) / `ctx_d30e101b408d` (`task_fb227d4e2f39`) | 확정 `brand.md`·`DESIGN.md` 사이트 반영 및 1440/390px·404 검증 | [`prompts/08_apply_brand_design_site.md`](../prompts/08_apply_brand_design_site.md) | `brand.md`·`DESIGN.md` 확정 반영, `travill-v1.md` 1차 발표 PDF 링크 1줄 제거, `PretendardVariable.woff2` 로컬 로드, `#FAFAF9/#18181B/#0F766E`·7단계 타이포·프로필·카드 수치 적용, 검증 스크린샷 5장 저장 | 오케스트레이터 직접 확인: `tsc`·`lint`·`npm run build` 통과, 1440/390/v2/404 스크린샷 4장 육안 확인, 전 파일 민감정보·타인 실명·AI 작업 시각 grep CLEAN, 작업자 Playwright 5페이지 가로 넘침 0건·콘솔 에러 0건·자리표시자 0건 확인 | 작업자가 1440px 캡처에서 `v2` 표 2열이 가려지는 CSS 문제(`white-space: nowrap`)를 발견해 `td` 줄바꿈·`min-width 8rem`으로 수정 | 예(스크린샷 실측으로 표 가림 CSS 결함 발견·수정) |
| T4-1 | Claude Code (`claude-opus-5-5`) / `ctx_e3843a4e52b1` (`task_5fdc50f267df`) | `README.md`(AI 사용 지도) 및 `docs/위임로그/김재민.md`(6칸) 작성 | [`prompts/09_readme_delegation_log.md`](../prompts/09_readme_delegation_log.md) | `README.md`(99줄, AI 사용 지도 4열 10행) 및 `docs/위임로그/김재민.md`(38줄, 6칸 표 7건) 완성 | 오케스트레이터 직접 확인: 두 파일 전문·상대 링크·4열/6칸 형식·`ai-log` 실기록 대조 완료, 실제 AI 작업 시각(`HH:MM`·`하루`)·민감정보·타인 실명 grep CLEAN | 없음 | 아니오 |
| T4-3 | Claude Code (`claude-opus-5-5`) / `ctx_1b33715e279d` (`task_4baa9a19183c`) | 시연 영상 대본(1~3분) 작성 | [`prompts/10_demo_script.md`](../prompts/10_demo_script.md) | `docs/영상대본.md`(99줄, 목표 2분 15초·순수 대본 759자, 체크리스트·장면표·말하기 팁·프롬프터용 순수 대본) 완성 | 오케스트레이터 직접 확인: `brand.md`·`travill-v1.md`·`travill-v2.md` 숫자 일치, 첫 화면→케이스→휴대폰/404 흐름 확인, AI 작업 시각·민감정보·타인 실명 grep CLEAN | 없음 | 아니오 |

## 사용자 확정 입력
- 공개 이메일: `jaemin886@gmail.com`
- GitHub 레포: 새 Public 레포 생성 예정 (배포 연동 단계에서 사용자 계정으로 실행)
- 서비스명: `Travill` (실제 레포 기준)
- 자소서 코치 MD: 별도 파일 없음. 로컬 `Downloads/261214_이력서_피드백_정리.md`(현직 백엔드 멘토링 정리)와 기존 `사실원장.md`·`07_경험뱅크`·이력서·Travill 1·2차 레포를 근거로 활용
- 디자인 방향: 깔끔한 최신 개발자 포트폴리오 / 테크 기업 스타일(Linear·Vercel·Stripe·토스 테크 블로그 계열)
- 타겟 공고: 공개 Notion 트래커(`지원 현황 트래커`)를 Playwright로 열어 상위 5순위 공고를 [`docs/context/공고/notion_top5_jobs.md`](context/공고/notion_top5_jobs.md)에 저장(통근 시간·위치 추정 제외)
- 신규 금지 규칙: 위임 로그, AI 기록, 케이스, 문서 어디에도 **실제 AI 사용 시각·작업 소요 시간**을 넣지 않는다
- 결정 게이트 1·2 확정: 한 줄 소개 **A안**(`"AI가 낸 결과를 정답표로 재서 확인하고, 고친 뒤 다시 재서 서비스로 배포하는 개발자"`) · 대표 역량 3개 확정 · 팔레트 **A안**(`#FAFAF9` / `#18181B` / `#0F766E`) · 글꼴 **A안**(`PretendardVariable.woff2` 로컬 로드) · 케이스 1·2 숫자 유지 및 `travill-v1.md` `1차 발표 자료 (PDF)` 링크 제외
- 최종 프로젝트 주제: 사용자 아이디어 대기 (`docs/최종기획_김재민.md`·`content/cases/final.md`는 주제 공유 후 작성)

## 발견한 환경 이슈 / 메모
- `vercel` CLI 미설치 (배포 단계에서 GitHub 연동 배포 또는 `npx vercel` 사용 예정)
- `pnpm` 미설치 (`npm 11.20.0`, Node `v26.11.1` 사용)
- `docs/context/자소서코치/` 폴더는 비어 있음 (자소서 코치 MD 없음 확인)
