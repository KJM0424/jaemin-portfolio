# T1-1: brand.md · DESIGN.md 초안 작성 (사용자 결정 게이트용)

## 목표
`/Users/woals/Desktop/취업준비/portfolio-site/brand.md`와 `/Users/woals/Desktop/취업준비/portfolio-site/DESIGN.md` 초안을 작성한다. 두 파일은 사용자가 한 줄 소개·대표 역량 3개·색·글꼴을 최종 선택할 수 있는 제안서이며, 확정 뒤 사이트(`src/`)와 발표 자료(`docs/presentation/`)의 단일 기준이 된다.

## 읽을 파일 (모두 읽기 전용 참조)
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- `/Users/woals/Desktop/취업준비/취업_2026하반기/01_나/말투.md`
- `/Users/woals/Desktop/취업준비/취업_2026하반기/01_나/사실원장.md` (확정 사실·금지 표현 확인용 — **타인 실명, 휴대폰 번호, 집 주소, 성적, 민감 개인정보는 절대 옮겨 적지 않는다**)
- `/Users/woals/Downloads/261214_이력서_피드백_정리.md` (현직 백엔드 개발자 1:1 피드백: "평가(Evaluation)" 강조, 배경 모르는 사람도 읽히는 쉬운 설명)
- `/Users/woals/Desktop/취업준비/05_GitHub_공개용/profile-KJM0424/README.md`
- `/Users/woals/orca/projects/wanted/README.md`
- `/Users/woals/orca/projects/travill/README.md`
- `/Users/woals/Desktop/취업준비/취업_2026하반기/04_지원기업/채널코퍼레이션_Applied_AI_Engineer/김재민_이력서_채널코퍼레이션_1221.md` (최근 자기소개 톤 참고용 — 전화번호·타인 실명 옮기지 않는다)
- `/Users/woals/Desktop/취업준비/portfolio-site/src/app/globals.css` (현재 뼈대 토큰 구조 참고만, 수정 금지)

## 만들 파일 (소유권)
- `/Users/woals/Desktop/취업준비/portfolio-site/brand.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/DESIGN.md`
- 위 2개 파일만 만든다. `src/**`, `content/**`, `CLAUDE.md`, `prompts/**`, `docs/**`, `submit/**`는 절대 건드리지 않는다.

## `brand.md` 필수 내용
1. **문서 상태**: `초안 (사용자 선택 대기 — 한 줄 소개·대표 역량 3개 확정 후 사이트 반영)`
2. **기본 정보**: 김재민 / AI 엔지니어 · 백엔드 개발자 / `jaemin886@gmail.com` / `https://github.com/KJM0424` (휴대폰 번호·집 주소·생년월일 절대 넣지 않는다)
3. **한 줄 소개 2안 + 추천안과 이유**
   - A안과 B안을 서로 방향이 분명히 다르게 작성한다(예: A안 "AI 결과의 근거와 실패를 측정으로 검증해 서비스까지 배포하는 개발자" 방향, B안 "문제를 쪼개 검증하고 백엔드·AI 파이프라인을 끝까지 배포하는 개발자" 방향).
   - 둘 다 `CLAUDE.md` 금지어·추상어 없이 쓰고, Travill 1·2차 및 확정 프로젝트 사실에 100% 기반한다.
   - 추천안 1개와 이유 2~3줄을 붙이고 `[사용자 선택: A안 / B안]`으로 표시한다.
4. **나를 설명하는 단어 3개** + 각 한 줄 근거(행동·숫자·산출물 기반, 추상어 지양).
5. **대표 역량 3개와 근거**
   - Travill 1·2차를 중심 근거로 두고, 필요 시 캠프 이전 확정 프로젝트(CrewVoice, RegTech, GCN-LSTM)의 검증된 사실만 1줄 보조 근거로 붙인다.
   - `사실원장.md` 10장 금지 표현·오류 수치(단위 오류, 팀원 배포/CI를 본인 일로 표기, 없는 인터뷰·논문, 미확인 수상, 팀 규모 왜곡 등)는 절대 쓰지 않는다.
   - 처음 나오는 개발 용어에는 괄호 한 줄 풀이를 붙인다.
6. **말투 규칙**
   - `말투.md` 특징(이유→결론, 과거형 단정, 추상어 대신 이름과 숫자, 쉼표·접속어 절제)
   - 12/14 멘토 피드백 반영: 배경 모르는 사람도 바로 이해하는 쉬운 문장, AI 영역에서 `평가(Evaluation)` 관점 명시
   - 쓰지 않는 말 목록(`CLAUDE.md` 3장 기준)
7. **첫 화면 소개(About) 초안** (`src/data/profile.ts`에 그대로 옮길 수 있는 분량)
   - 짧은 글(2~3문장)
   - 쓰는 도구(주력 / 협업 구분, 프로젝트 근거 있는 기술만 — `Redis`, `Kubernetes` 운영 경험 등 금지 표현 제외)
   - AI를 어떻게 쓰는지(설계 → 병렬 위임 → 측정·대조 검증 → 수정 루프)

## `DESIGN.md` 필수 내용
1. **문서 상태**: `초안 (사용자 선택 대기 — 색·글꼴 확정 후 src/app/globals.css 교체)`
2. **디자인 방향**: 깔끔한 최신 개발자 포트폴리오 / 테크 기업 스타일(Linear · Vercel · Stripe · 토스 테크 블로그 계열 미니멀 에디토리얼). 높은 가독성, 넉넉한 여백, 정보 위계 중심, 장식 최소화.
3. **색 (3개 이내)**
   - `--bg`, `--ink`, `--accent` 3개만 정의하고 `--surface`·`--muted`·`--border`는 `color-mix` 파생 규칙으로 명시한다.
   - **팔레트 A안 (추천)**: 오프화이트 `#FAFAF9` / 딥 차콜 `#18181B` / 딥 틸 `#0F766E` (기존 GitHub 프로필 톤과 일관된 개발자 테크 감성)
   - **팔레트 B안 (대안)**: 화이트 `#FFFFFF` / 딥 슬레이트 `#111827` / 코발트 `#2563EB` (모던 테크/Vercel·토스 계열)
   - 각 조합의 텍스트 대비율(본문·강조·보조 글자 기준 WCAG AA 4.5:1 이상인지)을 직접 계산해 표로 적고, `[사용자 선택: A안 / B안]`으로 표시한다.
4. **글꼴**
   - 본문/제목: `Pretendard` (시스템 폴백 `-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", "Segoe UI", Roboto, sans-serif`)
   - 코드/숫자: `JetBrains Mono` 또는 `SFMono-Regular` 폴백 스택, 수치 비교표에는 `font-variant-numeric: tabular-nums` 적용
5. **글자 크기 단계 (Type Scale)**: Display/H1, H2, H3, Body, Small/Meta, Code 각각의 `rem`/`px`, `line-height`, `font-weight`, `letter-spacing` 표.
6. **여백과 레이아웃 규칙**
   - `--content-max: 1120px`, `--prose-max: 720px`
   - 섹션 수직 간격, 카드 내부 패딩, 프로젝트 그리드(`1440px` 3열 / `md` 2열 / `390px` 1열), 표 가로 스크롤 래퍼(`.table-wrap`).
7. **하지 말 것 (Do Not)**
   - 4색 이상 새 색상 추가 금지
   - 그라데이션·네온·글로우 배경 금지
   - 과한 drop-shadow·호버 튀어오름 애니메이션 금지
   - 이모지·장식 아이콘 남발 금지
   - 기능 스크린샷 나열, 본인 사진 도배 금지
   - 390px 모바일 가로 스크롤 유발 요소 금지
   - 기술 숙련도 퍼센트바(`85%` 등) 금지
8. **적용 범위**: 사이트(`src/app/globals.css`), 케이스 페이지(`.prose-case`), 발표 자료 PDF(`docs/presentation/index.html`)에 동일 색 3개·글꼴·크기 비율을 그대로 적용하는 규칙 명시.

## 지킬 규칙
- `CLAUDE.md` 3장 전 항목 준수.
- 휴대폰 번호(`010-...`), 집 주소, 주민번호, API 키·토큰, 타인 실명(팀원·멘토·교수 등) 0건.
- 지어낸 숫자·경험·금지 표현 0건.
- 소유 파일(`brand.md`, `DESIGN.md`) 외 수정 금지, `git push` 금지.

## 완료 기준
- `/Users/woals/Desktop/취업준비/portfolio-site/brand.md` 및 `DESIGN.md` 생성 완료.
- 자가 grep 점검으로 민감정보·타인 실명·전화번호·금지어 0건 확인.
- `brand.md`에 한 줄 소개 2안, 단어 3개, 역량 3개+근거, 말투, About 초안이 모두 있고, `DESIGN.md`에 색 3개(A/B안+대비율), 글꼴, 크기 단계, 여백, 하지 말 것이 모두 있음.

## 보고 형식
1. 만든 파일 경로와 구성 요약
2. 사용자에게 결정받을 항목 비교표(한 줄 소개 A/B안, 대표 역량 3개, 팔레트 A/B안)
3. 수치·사실 출처 및 `[확인 필요]` 목록(있으면)
4. 자가 grep 검증 결과(민감정보·타인 실명·금지어)

Placement: this machine (local), the user's workspace is local.
