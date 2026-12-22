# T2-3: 케이스 1 (Travill 1차) 작성

## 목표
포트폴리오 케이스 1(`/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v1.md`)을 완성한다. 처음 사용자 문제와 MVP 범위 판단을 담고, 배운 점이 케이스 2(`Travill 2차`)의 `문제`로 자연스럽게 이어지게 쓴다.

## 읽을 파일 (모두 읽기 전용 참조)
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/_template.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/src/lib/case-sections.ts` (고정 6단계 `##` 제목 일치 필수)
- `/Users/woals/orca/projects/wanted/README.md`
- `/Users/woals/orca/projects/wanted/docs/ai-log.md`
- `/Users/woals/orca/projects/wanted/docs/stability.md`
- `/Users/woals/orca/projects/wanted/docs/design-notes.md`
- `/Users/woals/orca/projects/wanted/docs/presentation/index.html`
- `/Users/woals/orca/projects/wanted/프롬프트.md`
- 경계 확인 참고만: `/Users/woals/orca/projects/travill/README.md`의 "왜 만들었나" 절 (2차 구현 내용이나 문장은 쓰지 않는다)

## 만들/수정할 파일 (소유권)
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v1.md`
- 주의: 1차 예시 여행 데이터에 과거 본인 실명 이슈가 있었으므로 스크린샷은 복사하지 않고, **텍스트 구조도(코드블록)와 표 중심으로 증거를 명확히 구성**한다.
- 위 경로 외 절대 수정 금지 (`travill-v2.md`, `final.md`, `src/**`, `brand.md`, `DESIGN.md`, `CLAUDE.md`, `prompts/**`, `docs/**` 건드리지 말 것).

## 원고 필수 구성
### Frontmatter
- `slug: travill-v1`
- `title: "Travill 1차"`
- `subtitle: "여행 영수증 AI 정산 MVP · Streamlit + Gemini / Ollama"`
- `period`: 원본(`wanted/docs/ai-log.md` 등) 기준 실제 개발 기간 기입 (확인 불가 시 `[확인 필요]`)
- `status: ""` (작성 완료 상태로 배지 제거)
- `stack`: `[Python, Streamlit, Gemini API, Ollama, pytest, ruff]`
- `summary`: 한두 문장 핵심 요약 (3일 일정 안의 MVP 범위 판단 + 대표 수치)
- `links`:
  - GitHub: `https://github.com/KJM0424/travel-bill-wanted1`
  - 배포 서비스: `https://travill.streamlit.app/`

### 고정 6단계 `##` 제목 (순서·철자 정확히 일치)
1. `## 문제`
   - **처음 사용자 문제**: 여행이 끝난 뒤 총무에게 몰리는 3가지 수작업(영수증·예약 캡처 수기 옮겨 적기, 빠진 사람을 기억에 기대 1/N 분배, 복수 결제자 사이 송금 짝짓기 꼬임).
2. `## 내 역할·판단`
   - 개인 프로젝트: 문제 정의, 범위 판단, 구조 분리, 프롬프트 평가 기준 설계, 배포.
   - **MVP 범위 판단**: 3일 일정(`wanted/docs/ai-log.md` 날짜 확인) 안에 핵심 흐름(영수증 일괄 인식 → 참여자·결제자 수정 → 최소 송금 횟수 계산)부터 검증하기 위해 **로그인·DB를 빼고** Streamlit + 정산 파일(`JSON`) 내려받기/불러오기로 범위를 줄임.
   - **나중을 대비한 구조 분리**(텍스트 구조도 코드블록 포함): UI(`app.py`, `ui/`)와 계산·외부 호출(`core/`)을 분리해 `core/`가 Streamlit을 import하지 않게 함(`core/config.py` 선택적 import 제외). 인식기는 공통 함수 모양 `recognize(image, prompt_version) -> Receipt`로 추상화해 Gemini·로컬 Ollama·Mock을 갈아 끼울 수 있게 설계함.
   - 사진 보호 기준: 디스크 미저장, 전송 전 `EXIF` 제거 및 긴 변 1500px 리사이즈, 카드번호·승인번호 추출 금지.
3. `## 과정`
   - **AI가 한 것**과 **내가 결정하고 고친 것**을 나눠 표로 정리한다(`wanted/docs/ai-log.md` 실제 기록 기반으로만 작성).
   - 포함할 사실(모두 원본 확인 후 인용):
     - Orca git worktree 병렬 개발, `CLAUDE.md`와 프로세스/규칙 스킬 적용
     - 프롬프트 v1 오인식 원인 2가지 분석(예약 캡처의 체크인·대여 시각을 결제 시각으로 오인, 돌아간 영수증의 과세물품가액을 결제 금액으로 오인) → v2 규칙 추가
     - 정산 공식(`차액 = 낸 돈 − 부담할 돈`, 1원 단위 나머지는 결제자 부담, 회비 지갑을 가상 참여자로 처리), 중복 결제 의심 경고, 키 없이 화면을 확인하는 `Mock` 모드·예시 여행 설계
4. `## 결과`
   - **인식 평가 결과 표**(`qwen3-vl:8b-instruct`, 생성 영수증 13장): 핵심 3필드 `v1 76.9%(10/13) → v2 92.3%(12/13)`, 가게 이름 `100%`, 결제 시각 `84.6% → 92.3%`, 결제 금액 `92.3% → 100%`.
   - **평가 한계 솔직 기재**: 생성 이미지 13장뿐이고 같은 이미지를 보고 고쳐 향상이 크게 보일 수 있음, 호텔 예약 1건은 v2에서도 체크인 시각 오인, 배포 인식기 Gemini는 무료 하루 한도 때문에 13장 중 8장만 측정(8/8 정답)함, 실물 영수증 평가 미진행.
   - **테스트 · 오류 처리 · 안정성 증거**: 단위 테스트 + `AppTest` 총 `404개` 통과, `ruff` 정적 검사 통과, 3장 병렬 인식, 비밀번호(`APP_PASSWORD`)로 무료 API 한도 보호, 카카오 키 미설정 시 지도만 안내하고 정산 기능 유지.
5. `## 배운 점`
   - **케이스 2(`Travill 2차`)의 `문제`로 자연스럽게 이어지게 마무리** (2차 구현 세부 내용은 절대 쓰지 않는다):
     - `core/`와 화면을 나눠 둔 덕분에 정산 계산과 인식 파이프라인은 안정적으로 검증했지만, 실사용 관점에서는 **"총무 혼자 쓰는 도구"라는 구조적 한계**가 드러났다.
     - (1) 서버 저장소가 없어 새로고침하면 작업이 사라지고 파일을 직접 주고받아야 함
     - (2) 일행이 자기 내역을 직접 보거나 빠진 결제를 표시할 수 없음
     - (3) 실제 송금 완료 여부를 추적할 수 없고 배포 인식기 기준으로 전체 평가셋을 끝까지 재지 못함
     - 이 세 가지 한계가 다음 버전 설계의 출발점이 되었다.
6. `## 링크`
   - GitHub 저장소, Streamlit 배포 주소, 1차 발표 자료·AI 활용 기록·프롬프트 문서(GitHub `blob/main/...` 경로 또는 확인된 링크).

## 지킬 규칙
- **처음 나오는 개발 용어마다 괄호로 한 줄 풀이를 붙인다.** 예: `MVP(핵심 흐름만 먼저 검증하는 최소 기능 제품)`, `JSON(데이터를 글자로 저장·전달하는 표준 형식)`, `import(다른 코드 모듈을 불러와 쓰는 것)`, `추상화(바깥 사용법은 같게 두고 내부 구현만 갈아 끼울 수 있게 나누는 설계)`, `EXIF(사진 파일에 숨어 있는 촬영 시각·위치 같은 정보)`, `Mock(외부 API 대신 미리 정한 가짜 응답을 돌려주는 대역)`, `AppTest(브라우저 없이 Streamlit 화면 동작을 자동 검증하는 도구)`, `병렬 처리(여러 작업을 동시에 나눠 처리하는 방식)`, `정적 검사(코드를 실행하지 않고 규칙 위반·오류를 찾는 점검)`, `git worktree(한 저장소에서 여러 브랜치를 별도 폴더로 동시에 작업하는 기능)`.
- **금지**: 지어낸 숫자, `CLAUDE.md` 금지어·추상어·이모지, 타인 실명(팀원·강사 등), 휴대폰 번호, 집 주소, API 키·토큰 0건.
- 2차 케이스(`travill-v2.md`)의 내용을 앞당겨 쓰거나 문장을 반복하지 않는다.
- 병렬 작업자 W4가 동시에 작업 중이므로 **이 작업 안에서는 `npm run build`를 실행하지 않는다**(`.next/` 충돌 방지). YAML/6단계 h2/grep 자가 확인만 수행한다.
- 소유 파일 외 수정 금지, `git push` 금지.

## 완료 기준
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v1.md` 완성.
- YAML frontmatter 유효성, 고정 6단계 `##` 제목 일치, 용어 괄호 풀이, 민감정보·타인 실명·금지어 grep 0건 자가 확인.
- 본문에 사용한 **모든 숫자별 원본 파일 경로·줄번호 대조표**를 보고서에 작성.

## 보고 형식
1. 작성 파일 경로 및 섹션별 요약
2. 사용한 모든 숫자의 원본 출처 대조표(`숫자 | 원문 파일 경로 | 확인 줄`)
3. 사용자 결정 게이트용 "넣은 숫자 / 줄이거나 뺄 수 있는 후보"
4. `[확인 필요]` 목록(있으면)
5. 자가 검증 결과(YAML/6단계 체크, 민감정보·금지어 grep 결과)

Placement: this machine (local), the user's workspace is local.
