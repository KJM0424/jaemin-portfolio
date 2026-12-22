# T2-2: 케이스 2 (Travill 2차) 작성

## 목표
포트폴리오의 핵심 케이스 2(`/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v2.md`)를 완성한다. 배점 30점 중 핵심이며 통과 조건("케이스 1개 이상 완성")을 먼저 확보하는 작업이다.

## 읽을 파일 (모두 읽기 전용 참조)
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/_template.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/src/lib/case-sections.ts` (고정 6단계 `##` 제목 일치 필수)
- `/Users/woals/orca/projects/travill/README.md`
- `/Users/woals/orca/projects/travill/PRD.md`
- `/Users/woals/orca/projects/travill/db.md`
- `/Users/woals/orca/projects/travill/docs/stability.md`
- `/Users/woals/orca/projects/travill/docs/ai-log.md`
- `/Users/woals/orca/projects/travill/docs/review-first-look.md`
- `/Users/woals/orca/projects/travill/docs/위임로그/김재민.md`
- `/Users/woals/orca/projects/travill/docs/presentation/index.html`

## 만들/수정할 파일 (소유권)
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v2.md`
- (선택) `/Users/woals/Desktop/취업준비/portfolio-site/public/images/travill-v2/**` — `/Users/woals/orca/projects/travill/docs/screenshots/`에서 핵심 2~3장만 선별 복사할 수 있으나, **반드시 이미지에 실제 개인정보(전화번호·실제 계좌·이메일·타인 실명)가 없는지 직접 확인한 경우에만** 복사한다. 확인이 어렵거나 불필요하면 텍스트 아키텍처 다이어그램(코드블록)과 표 중심으로 작성한다.
- 위 경로 외 절대 수정 금지 (`travill-v1.md`, `final.md`, `src/**`, `brand.md`, `DESIGN.md`, `CLAUDE.md`, `prompts/**`, `docs/**` 건드리지 말 것).

## 원고 필수 구성
### Frontmatter
- `slug: travill-v2`
- `title: "Travill 2차"`
- `subtitle: "링크 하나로 함께 보는 여행 정산 · Next.js + FastAPI + Supabase"`
- `period`: 원본 문서·커밋 기준 실제 기간을 확인해 기입 (확인되지 않으면 `[확인 필요]`)
- `status: ""` (작성 완료 상태로 배지 제거)
- `stack`: `[Next.js, TypeScript, FastAPI, Supabase, Claude API, Render, Vercel]`
- `summary`: 한두 문장 핵심 요약 (1차 한계를 넘어 실배포 정산방으로 재설계한 사실 + 대표 숫자)
- `links`:
  - GitHub: `https://github.com/KJM0424/travill`
  - 배포 서비스: `https://travill.vercel.app`
  - 백엔드 상태 확인: `https://travill.onrender.com/health`

### 고정 6단계 `##` 제목 (순서·철자 정확히 일치)
1. `## 문제`
   - **1차 Travill에서 드러난 한계**가 곧 문제다: 총무 혼자 쓰는 도구였고, 서버 저장소가 없어 새로고침하면 정산이 사라졌으며, 친구가 자기 내역을 확인하거나 빠진 결제를 표시할 수 없었고, 송금 실행과 완료 추적도 분리돼 있었다.
   - 1차 구현을 장황하게 되풀이하지 말고 "1차의 한계 → 2차가 풀어야 할 문제"로 명확히 연결한다.
2. `## 내 역할·판단`
   - 개인 프로젝트: 문제 정의, 아키텍처·범위 판단, 위임·결과 검증, Supabase·Render·Vercel 배포 설정.
   - 핵심 기술적 판단(텍스트 아키텍처 다이어그램 코드블록 포함):
     - Streamlit을 버리고 `Next.js(Vercel) → FastAPI(Render) → Supabase(Postgres, Auth)`로 분리해 화면이 DB를 직접 호출하지 않게 한 이유.
     - 정산 계산 `backend/core/`는 1차 검증 코드를 재사용해 변경 범위를 줄인 판단.
     - 로그인은 선택으로 두고 여행 링크 토큰(`#k=`)을 서버에는 SHA-256 해시만 저장 + 전 테이블 `RLS` 활성화로 익명 키 접근 차단.
     - 회비형, 지도·여행 돌아보기, 예시 여행, 종료된 토스 아이디(`toss.me`, 2024년 8월 1일 종료)를 과감히 빼고 "링크 공유 + 사람별 받을 계좌 + 송금 앱 열기"에 집중한 판단.
3. `## 과정`
   - **AI가 한 것**과 **내가 결정하고 바로잡은 것**을 나눠 표로 정리한다.
   - 포함할 사실(모두 원본 `travill/docs/ai-log.md`·`위임로그/김재민.md`·`review-first-look.md`에서 재확인 후 정확히 인용):
     - Orca 워크트리 5개 트랙 병렬 위임과 계약 문서(`docs/design.md`)로 트랙 간 충돌 관리
     - 여행 토큰을 쿼리 `?k=`에서 프래그먼트 `#k=`로 옮겨 요청 로그 노출 차단
     - 가짜 테스트를 통과했으나 실제 Supabase에서 난 500 오류 재현·수정(`user_id` null 채우기)
     - 실제 브라우저 녹화 중 발견한 `CORS` 사전 요청(`preflight`) `authorization` 헤더 누락 수정 및 회귀 테스트(`test_api_cors.py`) 추가
     - 종료된 `toss.me` 제거 및 아이폰 실기 확인으로 토스·카카오페이 송금 딥링크 검증
     - 처음 보는 사람 관점 검토 작업자 24건 지적 중 22건 수정(이후 토스 주소 추가 수정)
4. `## 결과`
   - **1차 대비 전후 비교 표** (화면, 저장소, 사용자 구조, 계정, 인식기, 계좌·송금, 평가 측정 범위, 뺀 것)
   - **영수증 인식 평가(`claude-haiku-5-5`)**: 생성 영수증 13장 `v1 84.6%(11/13) → v2 92.3%(12/13)`(오류율 0%), 사진 영수증 5장 `100%(5/5)` — 1차 로컬 모델과 정확도는 같고 **배포에서 쓰는 인식기로 전체 평가셋을 끝까지 잰 점**이 개선임을 솔직히 명시.
   - **배포 서버 지연 개선**: 첫 인식 `14.7초 → 5.8초`(서버 기동 시 SDK 사전 로드), 후속 요청 `5.9~6.7초 → 4.6~5.5초`(Supabase 왕복 5회 → 2회, 인식 기록 응답 뒤 비동기 처리). 남은 2~3초 원인 미확인은 솔직히 기재.
   - **오류 처리 · 보안 · 테스트**: 공통 오류 형식(`AppError`) 상태 코드별 코드 표 또는 요약(`401/403/404/409/413/415/422/429/500/503` — 실제 원본 개수 확인 후 정확히 기재), 계좌 잠금 `PAYOUT_LOCKED`, 사진 미저장 + `HMAC-SHA256` 지문 기록, 백엔드 `pytest 348개`(live 1개 건너뜀) + 화면 `vitest 67개` 통과, 사용 검토 24건 중 22건 수정(토스 주소 추가 수정).
5. `## 배운 점`
   - 가짜(Mock) 테스트만 통과하고 실제 Supabase·브라우저 CORS·실제 폰 송금 링크에서 문제가 터진 경험("외부 경계와 실제 환경에서 검증해야 완료다").
   - 현재 남은 한계(안드로이드 실기 미확인, 서버 메모리 기반 요청 제한·세션 캐시, 인식 외 2~3초 지연 원인 미규명, 생성 13장/사진 5장 소규모 평가셋, 사진 속 카드번호 자동 마스킹 없음 등)를 솔직하게 명시.
6. `## 링크`
   - GitHub 저장소, 배포 서비스, 백엔드 `/health`, 2차 설계·안정성·AI 활용 기록 문서(GitHub `blob/main/...` 경로 또는 확인된 링크).

## 지킬 규칙
- **처음 나오는 개발 용어마다 괄호로 한 줄 풀이를 붙인다.** 예: `RLS(데이터베이스 행 단위 접근 제어)`, `CORS(다른 출처의 브라우저 요청을 허용하는 규칙)`, `preflight(본 요청 전에 브라우저가 보내는 허용 확인 요청)`, `SHA-256(원문을 되돌릴 수 없는 고정 길이 해시로 바꾸는 함수)`, `HMAC(비밀 키를 섞어 위변조를 막는 해시 지문)`, `딥링크(웹 버튼에서 모바일 앱의 특정 화면을 바로 여는 주소)`, `App Router(Next.js의 폴더 기반 페이지 라우팅)`, `프래그먼트(#k=, 서버로 전송되지 않는 주소 뒷부분)`, `회귀 테스트(고친 오류가 다시 생기지 않게 막는 자동 테스트)`.
- **금지**: 지어낸 숫자, `CLAUDE.md` 금지어·추상어·이모지, 타인 실명(팀원·강사 등), 휴대폰 번호, 집 주소, 실제 계좌번호(원본의 지어낸 예시 계좌도 실수 방지 차원에서 마스킹 또는 일반 표현 권장), API 키·토큰 0건.
- 1차 케이스와 같은 문장을 반복하지 않는다.
- 병렬 작업자 W5가 동시에 `travill-v1.md`를 쓰고 있으므로 **이 작업 안에서는 `npm run build`를 실행하지 않는다**(`.next/` 충돌 방지). 오케스트레이터가 두 케이스 완료 후 한 번에 빌드 검증한다.
- 소유 파일 외 수정 금지, `git push` 금지.

## 완료 기준
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v2.md` 완성.
- YAML frontmatter 유효성, 고정 6단계 `##` 제목 일치, 용어 괄호 풀이, 민감정보·타인 실명·금지어 grep 0건 자가 확인.
- 본문에 사용한 **모든 숫자별 원본 파일 경로·줄번호 대조표**를 보고서에 작성.

## 보고 형식
1. 작성 파일 경로 및 섹션별 요약
2. 사용한 모든 숫자의 원본 출처 대조표(`숫자 | 원문 파일 경로 | 확인 줄`)
3. 사용자 결정 게이트용 "넣은 숫자 / 줄이거나 뺄 수 있는 후보"
4. `[확인 필요]` 목록(있으면)
5. 자가 검증 결과(YAML/6단계 체크, 민감정보·금지어 grep 결과)

Placement: this machine (local), the user's workspace is local.
