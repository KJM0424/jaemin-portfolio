# T4-1: README(AI 사용 지도) 및 위임 로그 6칸 작성

## 목표
`/Users/woals/Desktop/취업준비/portfolio-site/README.md`와 `/Users/woals/Desktop/취업준비/portfolio-site/docs/위임로그/김재민.md`를 완성한다. 통과 조건("위임 로그 1개 이상")과 배점 AI 활용 과정 10점을 확보하는 작업이다.

## 읽을 파일 (모두 읽기 전용 참조)
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/ai-log.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/prompts/00_오케스트레이터.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/prompts/01_claude_md.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/prompts/02_site_skeleton.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/prompts/03_brand_design.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/prompts/04_case_travill_v2.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/prompts/05_case_travill_v1.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/prompts/06_competency_matrix.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/prompts/07_remove_ai_times.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/brand.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/DESIGN.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/역량매트릭스_김재민.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v1.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v2.md`

참고(병렬 작업자 W8이 `brand.md`·`DESIGN.md`·`src/`에 확정 반영 중): 사용자 확정 선택은 한 줄 소개 A안, 대표 역량 3개 확정, 팔레트 A안(`#FAFAF9` / `#18181B` / `#0F766E`), Pretendard 로컬 로드(`next/font/local`), 케이스 1·2 숫자 유지 + 1차 발표 PDF 링크 제외, 최종 프로젝트 주제는 사용자 아이디어 대기 상태다.

## 만들 파일 (소유권)
- `/Users/woals/Desktop/취업준비/portfolio-site/README.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/위임로그/김재민.md`
- 위 2개 파일만 생성한다. 다른 파일은 절대 건드리지 않는다.

## `README.md` 필수 구성
1. **프로젝트 소개 & 문서 링크 표**
   - 원티드 AI 네이티브 커리어 캠프 3차 프로젝트(김재민, AI 엔지니어 · 백엔드 개발자).
   - 배포 주소: `[Vercel 배포 후 기입]` (계정 연동 전이므로 지어내지 않는다).
   - 주요 문서 상대 경로 링크: `brand.md`, `DESIGN.md`, `content/cases/travill-v1.md`, `content/cases/travill-v2.md`, `docs/역량매트릭스_김재민.md`, `docs/위임로그/김재민.md`, `docs/ai-log.md`, `prompts/`.
2. **만든 방법**
   - 오케스트레이터(계획 → 작업 분해 → 병렬 위임 → 직접 검증 → 병합) + Claude Code(`claude-opus-5-5`) 작업자(파일 소유권 분리, 동시 3명 이하) + 결정 게이트(사람이 직접 선택하는 항목은 제안만 하고 멈춤).
   - 참고: 사용자 지시에는 `Opus 5.6`이었으나 Orca 설치 목록의 최신 Opus 모델인 `claude-opus-5-5`로 실행했음을 사실대로 1줄 적는다.
3. **로컬 실행 및 검증 명령**
   - `npm install`, `npm run dev`, `npx tsc --noEmit`, `npm run lint`, `npm run build`.
4. **폴더 구조 표** (`CLAUDE.md` 2장 기준).
5. **AI 사용 지도 표 (정확히 4열)**
   - 열: `부분 | 만든 도구 | 쓴 프롬프트·스킬 | 사람이 결정한 것`
   - 포함할 행: 공통 규칙(`CLAUDE.md`), 사이트 뼈대·디자인 적용(`src/`), 브랜드·디자인 기준(`brand.md`, `DESIGN.md`), 케이스 2(`content/cases/travill-v2.md`), 케이스 1(`content/cases/travill-v1.md`), 역량 매트릭스(`docs/역량매트릭스_김재민.md`), AI 사용 시각 제거 규칙(`T0-fix`), README·위임 로그, 시연 영상 대본(진행 중), 최종 프로젝트 기획(대기 중).
   - 각 행의 프롬프트 열은 `prompts/`의 실제 파일 링크로 연결한다.
6. **검증 및 공개 보안 원칙**
   - 원본 레포 숫자 대조, 민감정보·키·타인 실명·실제 AI 작업 시각 미기재, Public 레포 보안.

## `docs/위임로그/김재민.md` 필수 구성
1. **머리말 및 역할 경계 표**: 사람(결정 게이트·배포 계정·피드백) / 오케스트레이터(계획·분해·검증·병합) / Claude Code 작업자(소유 파일 구현·초안·자가 검증) 역할 표.
2. **위임 로그 본표 (정확히 6칸)**
   - 열: `목표 | 프롬프트 | 결과 | 검증 | 수정 | 배운 점`
   - 반드시 이번 3차 프로젝트 `docs/ai-log.md`에 실제로 기록된 위임 사실만 적는다(지어쓰기 금지).
   - 포함할 실제 사례:
     1. `T0-1` 공통 규칙(`CLAUDE.md`) 작성
     2. `T0-2` Next.js 사이트 뼈대 구축
     3. `T1-1` `brand.md` · `DESIGN.md` 초안 제안 (금지어 `협업`→`함께 쓴 도구` 회피, 대비율 직접 계산, 검수 중 장 번호 오기 `7장→6장` 발견)
     4. `T2-2` 케이스 2 (`Travill 2차`) 작성 (자가 대조로 근거 없는 이유 5곳 원문 정정 및 AI/본인 발견 주체 분리)
     5. `T2-3` 케이스 1 (`Travill 1차`) 작성 (원격 `main`에서 `프롬프트.md` 삭제를 사전 발견해 `prompts/v1.md·v2.md` HTTP 200 링크로 교체, `travill-v2.md`와 중복 문장 0건 확인)
     6. `T0-fix` 사용자 피드백 즉시 규칙화(실제 AI 사용 시각·작업 시간 제거를 `CLAUDE.md` 3장 6번 영구 규칙으로 올리고 기존 문서 일괄 정리, 성능 수치는 보존)
     7. `T3-1` 역량 매트릭스 및 최종 후보 3안 작성 (Notion 공개 페이지 렌더링으로 상위 5개 공고 확보·통근/위치 제외, AI 작성 코드를 본인 구현으로 부풀리지 않아 `⭕ 0 · △ 3 · ❌ 2`로 정직하게 판정)
   - `T2-1`, `T4-1`, `T4-3`처럼 아직 검증이 끝나지 않은 작업은 결과를 지어내지 말고 `README.md` AI 사용 지도 표에 `진행 중` 정도로만 적고, 위임 로그 본표에는 이미 검증된 위 7건만 싣는다!
3. **남은 작업 / 사용자 결정 대기**: 최종 프로젝트 주제(사용자 아이디어 대기), 발표 자료 PDF, `submit/` 정리, 원격 푸시·Vercel 배포.

## 절대 지킬 규칙
- **실제 AI 사용 시각·작업 소요 시간(`HH:MM`, `"하루 동안"`, `"하루 만에"`, `"새벽부터"`, `"몇 분"`)을 절대 쓰지 않는다.**
  - 주의: `T0-fix` 사례를 설명할 때도 `"02:39"` 같은 실제 시각 숫자를 예로 들지 말고 `"HH:MM 형식 작업 시각"`·`"일 단위 미만 작업 표현"`처럼 일반 표현으로 적는다!
- `CLAUDE.md` 금지어·추상어·이모지 0건(필수 기호 `⭕`, `△`, `❌`는 역량 매트릭스 인용 시에만 허용).
- 타인 실명, 휴대폰 번호, 집 주소, 통근 시간, API 키·토큰 0건.
- 소유 파일 2개 외 수정 금지, `git push` 금지.

## 완료 기준
- `README.md`와 `docs/위임로그/김재민.md` 생성 완료.
- `README.md` AI 사용 지도 표 4열 일치, `위임로그/김재민.md` 정확히 6칸 표 일치, `docs/ai-log.md` 실제 기록과 내용 일치.
- grep 점검: 실제 AI 작업 시각(`HH:MM` 등), 민감정보, 타인 실명, 금지어, 이모지 0건.

## 보고 형식
1. 만든 파일 경로와 목차 요약
2. 위임 로그에 수록한 7건 목록
3. 자가 grep 검증 결과(AI 작업 시각·민감정보·타인 실명·금지어)

Placement: this machine (local), the user's workspace is local.
