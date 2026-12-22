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

## 발견한 환경 이슈 / 메모
- `vercel` CLI 미설치 (배포 단계에서 GitHub 연동 배포 또는 `npx vercel` 사용 예정)
- `pnpm` 미설치 (`npm 11.20.0`, Node `v26.11.1` 사용)
- `docs/context/공고/` 및 `docs/context/자소서코치/` 폴더는 비어 있음 (사용자 입력 대기)
- `취업_2026하반기/` 자료에 이메일이 2종 혼재하여 사이트 뼈대에는 `[이메일 확인 필요]` 자리표시자로 둠
