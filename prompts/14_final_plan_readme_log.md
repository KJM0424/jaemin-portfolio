# T6-docs-final: 최종 기획 빈칸 양식, README 최신화, 위임 로그 갱신

## 목표
사용자가 최종 프로젝트 주제를 **아직 미정(빈칸 유지)**으로 진행하고 색 시안 **3번(딥 슬레이트)**을 확정했다.
1. `docs/최종기획_김재민.md` 1장 빈칸 양식을 만들고(파일명에 "발표" 절대 금지),
2. `README.md`를 확정 디자인·원격 레포 주소·최신 문서 목록·AI 사용 지도로 갱신하고,
3. `docs/위임로그/김재민.md` 6칸 표에 `docs/ai-log.md`에서 검증 완료된 5건을 추가해 총 12건으로 정리한다.

## 읽을 파일 (먼저 모두 읽을 것)
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/brand.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/DESIGN.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/역량매트릭스_김재민.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/ai-log.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/README.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/위임로그/김재민.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/prompts/00_오케스트레이터.md`

## 만들/수정할 파일 (소유권)
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/최종기획_김재민.md` (신규 생성)
- `/Users/woals/Desktop/취업준비/portfolio-site/README.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/위임로그/김재민.md`

**절대 건드리지 말 것**: `brand.md`, `DESIGN.md`, `src/**`, `content/cases/**`, `docs/역량매트릭스_김재민.md`, `docs/영상대본.md`, `docs/ai-log.md`, `docs/presentation/**`, `docs/screenshots/**`, `CLAUDE.md`, `prompts/**`, `submit/**`.

## 세부 지시

### 1. `docs/최종기획_김재민.md` (1장 빈칸 양식)
- 파일명은 반드시 `최종기획_김재민.md`("발표" 단어 절대 넣지 않음).
- **사용자 지시: 최종 프로젝트 주제는 미정이므로 주제를 절대 지어내거나 임의로 확정하지 않는다.**
- 상단 안내: `> 상태: 주제 미정(빈칸 양식). 주제를 확정한 뒤 아래 [주제 확정 후 기입] 칸을 채운다. 혼자 3주 진행한다.`
- 필수 7개 항목을 1장 분량으로 구성한다:
  1. **문제**: `[주제 확정 후 기입]` (무엇이 불편하거나 비어 있는지, 왜 풀어야 하는지)
  2. **누구를 위해**: `[주제 확정 후 기입]` (사용자 대상과 사용 상황)
  3. **만들 것 (MVP 범위)**: `[주제 확정 후 기입]` (핵심 기능, 구조, 배포 방식)
  4. **증명할 역량 (역량 매트릭스 빈칸)**: 이 항목만 `docs/역량매트릭스_김재민.md`의 검증된 사실을 근거로 요약 표로 채운다.
     - 캠프 판정 요약: `⭕ 0 · △ 3 · ❌ 2`
     - `❌` 2번: RAG · 지식 전처리 · Vector DB 파이프라인 (캠프 결과물에 청킹·임베딩·Vector DB 없음; 보조 반영 시 `△`)
     - `❌` 5번: LLM 파인튜닝 · AI 레드팀 · 보안 도메인 (파인튜닝·프롬프트 인젝션 시험 기록 없음)
     - `△` 1번: LLM 에이전트 · Tool/API 호출 · 가드레일 (LangGraph 라우팅·가드레일 차단율 측정 없음)
     - `△` 3번: AI 응답 자동 평가 · 벤치마크 · 테스트셋 운영 (생성형 답변 자동 채점·운영 없음)
     - `△` 4번: 백엔드 API · 관계형 DB · 비동기 작업 큐 · 컨테이너/클라우드 배포 (작업 큐·Docker 배포·직접 작성 서버 코드 없음)
     - 공통 과제: 다음 프로젝트에서는 핵심 모듈을 직접 작성하거나 AI 코드 PR 리뷰 기록을 남겨 `⭕`로 올린다.
     - 최종 주제 확정 후 위 항목 중 어떤 칸을 채울지 표시: `[주제 확정 후 기입]`
  5. **성공 지표**: `[주제 확정 후 기입]` (정량 기준, 측정 방법, 전후 비교 계획)
  6. **하지 않을 것**: `[주제 확정 후 기입]` (3주 안에 빼는 기능과 이유)
  7. **3주 일정 (혼자 진행)**: 시작일 `[확인 필요]` 기준 1주차·2주차·3주차 표의 작업/산출물 칸을 `[주제 확정 후 기입]`으로 비워 둔다.
- 맨 아래 참고 한 줄: 타겟 공고 기반 후보 3안은 [`docs/역량매트릭스_김재민.md`](역량매트릭스_김재민.md) 4장에 정리돼 있으며, 사용자 아이디어와 비교해 확정한다.

### 2. `README.md` 최신화
- 상단 정보:
  - GitHub Public 레포: `https://github.com/KJM0424/jaemin-portfolio`
  - 배포 주소: `[Vercel 배포 주소 기입]`
  - 디자인 확정: `시안 3 딥 슬레이트(#FAFAFA / #171717 / #1E3A5F), 760px 단일 컬럼 문서형, Pretendard 로컬 로드`
  - 기술: `Next.js(App Router), TypeScript, Tailwind CSS, Vercel 배포`
- 1장 문서 링크 표에 아래 문서들을 모두 연결한다(실제 존재하는 파일 또는 같은 Wave 6에서 생성 중인 `docs/최종기획_김재민.md`, `docs/presentation/김재민_포트폴리오_발표.pdf` 포함):
  - `brand.md`, `DESIGN.md`, `content/cases/travill-v1.md`, `content/cases/travill-v2.md`, `docs/역량매트릭스_김재민.md`, `docs/최종기획_김재민.md`, `docs/위임로그/김재민.md`, `docs/영상대본.md`, `docs/presentation/김재민_포트폴리오_발표.pdf`, `docs/ai-log.md`, `prompts/`, `CLAUDE.md`, `submit/`
- 4장 폴더 구조 표도 최신 상태(`submit/`, `docs/presentation/`, `docs/최종기획_김재민.md`, `docs/영상대본.md`)로 정리한다.
- 5장 AI 사용 지도(4열: `부분 | 만든 도구 | 쓴 프롬프트·스킬 | 사람이 결정한 것`):
  - 오래된 `진행 중` 문구와 이전 팔레트 A안(`#FAFAF9 / #18181B / #0F766E`) 표기를 모두 최신 확정 값(시안 3 딥 슬레이트 `#FAFAFA / #171717 / #1E3A5F`)으로 교체한다.
  - `T0-1`, `T0-2`, `T1-1`, `T2-2`, `T2-3`, `T0-fix`, `T3-1`, `T2-1`, `T4-1`, `T4-3`, `T5-redesign`, `T5-resume-sync` 완료 상태와 Wave 6(`T6-theme3-polish` 시안 3 적용·마감 정리, `T6-docs-final` 최종기획 빈칸·README·위임로그, `T6-presentation-pdf` 7분 발표 PDF)를 정확히 반영한다(`prompts/11_redesign_deslop.md`~`15_presentation_pdf.md` 링크 포함).
  - 최종 프로젝트 내용은 `주제 미정(빈칸 양식으로 유지)`이라고 정확히 쓴다.
- 실제 AI 사용 시각·소요 시간 표현 절대 금지.

### 3. `docs/위임로그/김재민.md` 최신화
- 기존 7건(`T0-1`, `T0-2`, `T1-1`, `T2-2`, `T2-3`, `T0-fix`, `T3-1`)은 유지한다(6칸: `목표 | 프롬프트 | 결과 | 검증 | 수정 | 배운 점`).
- `docs/ai-log.md`에서 검증 완료로 기록된 아래 **5건**을 정확히 옮겨 추가해 총 **12건**으로 만든다(지어내지 말고 `docs/ai-log.md` 내용만 근거로 사용):
  1. `T2-1` (프롬프트 `08_apply_brand_design_site.md`) — 초기 확정 디자인 반영, 1440px 캡처에서 `v2` 표 2열 가림 CSS 결함(`white-space: nowrap`) 발견·수정(`td` 줄바꿈, `min-width: 8rem`) 사례 포함
  2. `T4-1` (프롬프트 `09_readme_delegation_log.md`) — `README.md`(AI 사용 지도)·`docs/위임로그/김재민.md` 6칸 작성
  3. `T4-3` (프롬프트 `10_demo_script.md`) — 시연 영상 대본 작성
  4. `T5-redesign` (프롬프트 `11_redesign_deslop.md`) — Vercel 1차 배포 AI slop 피드백 반영, 둥근 회색 카드 12개·장식 번호·KPI 숫자·`→`/`·` 제거, 760px 단일 컬럼 개편 및 3색 시안 실렌더 비교 후 시안 3 확정
  5. `T5-resume-sync` (프롬프트 `12_resume_sync_docs.md`) — 최신 피드백 반영 이력서 기준 역량 매트릭스·영상 대본 동기화, 교차 대조 중 `영상대본.md` 35행 날짜 위치 표기 오류(`오른쪽` → 왼쪽 고정 칸) 발견
- Wave 6 작업 3건은 아직 검증 전이므로 2장 본표에 완료처럼 넣지 말고, 3장 "남은 작업과 사용자 결정 대기" 표에 정리한다(최종 프로젝트 주제 확정 후 빈칸 기입, Wave 6 검증·`submit/` 정리, 원격 `git push`·Vercel 배포 주소 기입, 시연 영상 녹화, Google Drive 업로드).

## 지킬 규칙
- `CLAUDE.md` 3장 1~6번 전 규칙 준수(실제 AI 사용 시각 `HH:MM`·`하루`·`새벽`·`몇 분` 등 작업 소요 시간 0건, 금지어·이모지(매트릭스 판정 기호 `⭕`·`△`·`❌`만 허용)·타인 실명·전화번호·집 주소·키 0건).
- 소유 파일 외 수정 금지, `git commit` 및 `git push` 금지.

## 완료 기준
- `docs/최종기획_김재민.md` 생성 완료(파일명에 "발표" 없음, 주제 미정 빈칸 유지, 7개 필수 항목 완비).
- `README.md` 4열 AI 사용 지도, `docs/위임로그/김재민.md` 6칸 12건 열 수 일치 및 상대 링크 확인.
- 자가 grep(민감정보·타인 실명·전화번호·`HH:MM`·`하루`·`몇 분`·금지어·이모지) CLEAN.

## 보고 형식
1. 작성/수정한 3개 파일 핵심 요약
2. 표 열 수 검증 결과(`README.md` 4열, 위임로그 6칸 12행) 및 링크 점검 결과
3. 자가 grep 결과 및 남은 특이사항

Placement: this machine (local), the user's workspace is local.
