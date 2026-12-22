# AI 활용 및 위임 기록 (ai-log)

> 원칙: 위임할 때마다 목표, 준 프롬프트, 결과, 무엇과 대조해 검증했는지, 고친 것을 그때그때 기록한다. 나중에 지어 쓰지 않는다.
> 오케스트레이터 원본 프롬프트: [`prompts/00_오케스트레이터.md`](../prompts/00_오케스트레이터.md)
> 모델 참고: 사용자 지시에는 `Opus 5.6`으로 적혀 있었으나, Orca 설치 목록(`orca agent models`)의 최신 Claude Opus 모델이 `claude-opus-5-5`여서 `claude-opus-5-5`로 위임한다.

## Run 정보
- Run ID: `run_6681378f082e`
- 시작 시각: 2026-12-22 12:43 KST
- 마감 시각: 2026-12-23 09:50 KST

## 위임 기록

| 시각 | 작업 ID | 담당 / Dispatch ID | 목표 | 준 프롬프트 | 결과 | 무엇과 대조해 검증했는지 | 고친 것 | 위임 로그 후보 |
|---|---|---|---|---|---|---|---|---|
| 2026-12-22 12:43 | T0-1 | Claude Code (`claude-opus-5-5`) / `ctx_35572d34dd1e` (`task_7d25e6775a32`) | 프로젝트 공통 규칙 `CLAUDE.md` 작성 | [`prompts/01_claude_md.md`](../prompts/01_claude_md.md) | `CLAUDE.md` 작성 완료 (108줄, 7개 섹션) | `prompts/00_오케스트레이터.md`·`01_claude_md.md`와 전문 대조(필수 규칙 5개, 말투 금지어, 케이스 6단계, 소유권, 결정 게이트 4종 모두 확인), 전화번호·키·타인 실명·이메일 grep 0건(CLEAN) 직접 확인 | 없음 | 아니오 |
| 2026-12-22 12:43 | T0-2 | Claude Code (`claude-opus-5-5`) / `ctx_4be9540dec1b` (`task_09c79a6108df`) | Next.js 포트폴리오 사이트 뼈대 구축 | [`prompts/02_site_skeleton.md`](../prompts/02_site_skeleton.md) | Next.js 16.5.3 + Tailwind 4 + TypeScript 6.0.3 뼈대 완성(토큰 `globals.css`, `profile.ts`, `projects.ts`, remark 마크다운 로더, `/cases/[slug]`, 404, 스텁 4개) | 오케스트레이터 직접 확인: `npx tsc --noEmit`·`npm run lint`·`npm run build` 모두 exit 0(정적 라우트 5개 확인), 키·전화번호·타인 실명·이메일 grep CLEAN, 작업자 헤드리스 Chrome 1440·390px 가로 넘침 0건 및 XSS sanitize 확인 | 없음 | 아니오 |
| 2026-12-22 14:35 | T1-1 | Claude Code (`claude-opus-5-5`) / `ctx_202fcb24d75b` (`task_eaf50a1710d8`) | `brand.md`·`DESIGN.md` 초안 제안 | [`prompts/03_brand_design.md`](../prompts/03_brand_design.md) | `brand.md`(151줄)·`DESIGN.md`(200줄) 초안 완료(한 줄 소개 A/B, 단어 3, 역량 3+근거, About 초안, 팔레트 A/B WCAG AA 대비율 계산, 7단계 타이포, 여백·Do Not) | 오케스트레이터 직접 확인: `brand.md`·`DESIGN.md` 전문 대조, 민감정보·타인 실명·전화번호 grep CLEAN, 사실원장 금지표현 미혼입 확인. 사소한 교차참조 오기 1건 발견(`brand.md` 128줄 `DESIGN.md` 7장 → 실제 6장, Gate 1 확정 시 함께 수정 예정) | 확정 반영 시 `brand.md` 128줄 장 번호 수정 예정 | 아니오 |
| 2026-12-22 14:35 | T2-2 | Claude Code (`claude-opus-5-5`) / `ctx_4383417ad4d0` (`task_b952297cc406`) | 케이스 2 (`Travill 2차`) 작성 | [`prompts/04_case_travill_v2.md`](../prompts/04_case_travill_v2.md) | `content/cases/travill-v2.md`(195줄) 완성 — 고정 6단계, AI/사람 분리 표, 실제 환경 오류 5건, 1차 대비 표, 평가·지연·AppError(11종·34코드)·테스트(348/67)·한계 7개 정리 | 오케스트레이터 직접 확인: 원고 전문·출처표 26건 대조, 6단계 h2 일치·개발 용어 괄호 풀이 확인, `travill-v1.md`와 중복 문장 0건, `tsc`·`lint`·`npm run build` 통과, 민감정보·타인 실명 grep CLEAN | 작업자 자가 대조 중 근거 없는 이유 5곳을 원문 표현으로 정정하고 AI·본인 발견 주체 분리 | 예(사실 검증·주체 구분) |
| 2026-12-22 14:35 | T2-3 | Claude Code (`claude-opus-5-5`) / `ctx_b8317a11cef0` (`task_ec1836408d8a`) | 케이스 1 (`Travill 1차`) 작성 | [`prompts/05_case_travill_v1.md`](../prompts/05_case_travill_v1.md) | `content/cases/travill-v1.md`(186줄) 완성 — 고정 6단계, 3일 MVP 범위 판단, `core`/`ui` 분리 구조도, v1→v2 평가표(76.9%→92.3%), 테스트 404개·이상 입력 8종·실패 7종, 2차 문제로 이어지는 한계 3개 | 오케스트레이터 직접 확인: 원고 전문·출처표 24건 대조, 작업자 원본 레포 `pytest` 404 passed·`ruff` 재실행 확인, `travill-v2.md`와 중복 문장 0건, `tsc`·`lint`·`npm run build` 통과, 민감정보·타인 실명 grep CLEAN | 원격 main에서 `프롬프트.md` 삭제를 발견해 깨질 링크를 `prompts/v1.md`·`v2.md`(HTTP 200)로 교체 | 예(원격 삭제 링크 사전 차단) |

## 사용자 확정 입력 (2026-12-22 14:31)
- 공개 이메일: `jaemin886@gmail.com`
- GitHub 레포: 새 Public 레포 생성 예정 (배포 연동 단계에서 사용자 계정으로 실행)
- 서비스명: `Travill` (실제 레포 기준)
- 자소서 코치 MD: 별도 파일 없음. 로컬에서 찾은 `Downloads/261214_이력서_피드백_정리.md`(현직 백엔드 멘토링 정리)와 기존 `사실원장.md`·`07_경험뱅크`·`12/21 이력서`·Travill 1·2차 레포를 근거로 활용
- 디자인 방향: 깔끔한 최신 개발자 포트폴리오 / 테크 기업 스타일(Linear·Vercel·Stripe·토스 테크 블로그 계열)
- 타겟 공고: 사용자가 전달한 Notion 링크는 로그인 필요 비공개 페이지라 직접 열지 못해 텍스트 복붙 또는 로컬 `04_지원기업/` 지정 요청 중

## 발견한 환경 이슈 / 메모
- `vercel` CLI 미설치 (배포 단계에서 GitHub 연동 배포 또는 `npx vercel` 사용 예정)
- `pnpm` 미설치 (`npm 11.20.0`, Node `v26.11.1` 사용)
- `docs/context/공고/` 및 `docs/context/자소서코치/` 폴더는 비어 있음 (사용자 입력 대기)
- `취업_2026하반기/` 자료에 이메일이 2종 혼재하여 사이트 뼈대에는 `[이메일 확인 필요]` 자리표시자로 둠
