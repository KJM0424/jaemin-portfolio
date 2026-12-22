# T7-submit-pack: submit 7종 정리 및 README·위임로그 마무리

## 목표
Wave 6(`T6-theme3-polish`, `T6-docs-final`, `T6-presentation-pdf`)의 오케스트레이터 검증이 모두 끝났다.
1. `README.md`의 AI 사용 지도와 안내 문구를 최종 완료 상태로 갱신하고,
2. `docs/위임로그/김재민.md` 6칸 표에 Wave 6 검증 완료 3건을 옮겨 총 **15건**으로 정리한 뒤,
3. Google Drive 업로드용 `submit/` 폴더에 **정확히 7개 파일**(`제출서.md` 신규 작성 + 원본 6개 바이트 동일 사본)을 모은다.

## 읽을 파일 (먼저 모두 읽을 것)
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/brand.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/DESIGN.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/ai-log.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/README.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/위임로그/김재민.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/역량매트릭스_김재민.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/최종기획_김재민.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/영상대본.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/prompts/00_오케스트레이터.md`

## 만들/수정할 파일 (소유권)
- `/Users/woals/Desktop/취업준비/portfolio-site/README.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/위임로그/김재민.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/submit/**`

**절대 건드리지 말 것**: `brand.md`, `DESIGN.md`, `CLAUDE.md`, `src/**`, `content/**`, `docs/역량매트릭스_김재민.md`, `docs/최종기획_김재민.md`, `docs/영상대본.md`, `docs/presentation/**`, `docs/screenshots/**`, `docs/ai-log.md`, `prompts/**`.

## 세부 지시

### 1. `README.md` 마무리
- 5장 AI 사용 지도(4열: `부분 | 만든 도구 | 쓴 프롬프트·스킬 | 사람이 결정한 것`)에서 `T6-theme3-polish`, `T6-docs-final`, `T6-presentation-pdf`의 `Wave 6, 검증 대기` 표기를 `완료`로 바꾼다.
  - `T6-docs-final`은 `README · 위임 로그` 행과 `최종 프로젝트 기획` 행 두 곳 모두 반영한다.
- `submit/` 정리 행(`T7-submit-pack`, `검증 대기`, [`16_submit_package.md`](prompts/16_submit_package.md), 사람이 결정한 것: `제출 파일 구성과 파일명 규칙(역량매트릭스·최종기획에 "발표" 미포함), Google Drive 업로드는 본인이 직접`)을 표에 추가한다(4열 유지).
- 75행과 96행의 "Wave 6 검증 대기" 안내 문구도 최종 상태(`T7-submit-pack`만 검증 대기)에 맞게 정리한다.

### 2. `docs/위임로그/김재민.md` 15건 정리
- 기존 12건(`T0-1`~`T5-resume-sync`)은 그대로 유지한다.
- `docs/ai-log.md`에서 검증 완료로 기록된 Wave 6 **3건**(`T6-theme3-polish`, `T6-docs-final`, `T6-presentation-pdf`)을 2장 6칸 표(`목표 | 프롬프트 | 결과 | 검증 | 수정 | 배운 점`)에 정확히 옮겨 추가해 총 **15건**으로 만든다.
  - 특히 `T6-presentation-pdf`에는 작업자가 Chromium 컬러 이모지(`⭕`·`❌`)의 4번째 색 이탈을 단색 필터(`grayscale(1) brightness(0.35)`)로 차단한 점과 5쪽 오류 발견 주체를 원문대로 분리한 점을 반드시 포함한다.
  - 지어내지 말고 `docs/ai-log.md` 내용만 근거로 쓴다.
- 3장 "남은 작업과 사용자 결정 대기" 표에서 Wave 6 3건을 빼고 아래 항목만 남긴다:
  - 최종 프로젝트 주제 확정 후 빈칸 기입(`docs/최종기획_김재민.md`, `content/cases/final.md`, 발표 PDF 10쪽)
  - `submit/` 정리(`T7-submit-pack`, 검증 대기)
  - 원격 `git push` 및 Vercel 배포 주소 기입(사용자 직접 실행)
  - 시연 영상 녹화(사용자 직접 실행, `docs/영상대본.md`)
  - Google Drive `submit/` 업로드(사용자 직접 실행)

### 3. `submit/` Google Drive 업로드 패키지 (정확히 7개 파일)
- 먼저 `submit/제출서.md`를 신규 작성한다:
  - **제출자**: 김재민 / AI 엔지니어 · 백엔드 개발자 / `jaemin886@gmail.com` / `https://github.com/KJM0424`
  - **제출 링크 표**:
    - GitHub Public 레포: `https://github.com/KJM0424/jaemin-portfolio`
    - 배포 주소: `[git push 후 Vercel 배포 주소 기입]`
    - 시연 영상(1~3분): `[docs/영상대본.md로 녹화 후 링크 기입]`
  - **드라이브 업로드 파일 7종 표** (파일명, 내용, 상태):
    - `제출서.md`, `brand.md`, `DESIGN.md`, `역량매트릭스_김재민.md`, `최종기획_김재민.md`("주제 미정 빈칸 양식" 명시), `위임로그_김재민.md`("검증 완료 15건" 명시), `김재민_포트폴리오_발표.pdf`("16:9 10쪽, 10쪽 주제 미정 빈칸 틀" 명시)
  - **통과 조건 4개 체크리스트**:
    - 배포 주소(휴대폰 포함)에서 사이트가 열린다 — `[git push 후 확인]`
    - 케이스 1개 이상이 문제부터 링크까지 완성돼 있다 — `완료 (Travill 1차, 2차 2개)`
    - 지어낸 숫자·경험, 키·토큰, 개인정보가 없다 — `완료 (전수 grep 점검 통과)`
    - 위임 로그가 1개 이상 있다 — `완료 (검증 완료 15건)`
  - **확정 디자인 요약**: 시안 3 딥 슬레이트(`#FAFAFA / #171717 / #1E3A5F`), Pretendard 로컬 로드, `760px` 단일 컬럼 문서형.
- 위 `docs/위임로그/김재민.md` 15건 갱신이 **끝난 뒤** 아래 6개 원본을 정확히 복사(`cp`)한다:
  - `brand.md` → `submit/brand.md`
  - `DESIGN.md` → `submit/DESIGN.md`
  - `docs/역량매트릭스_김재민.md` → `submit/역량매트릭스_김재민.md` (**파일명에 `"발표"` 절대 없음**)
  - `docs/최종기획_김재민.md` → `submit/최종기획_김재민.md` (**파일명에 `"발표"` 절대 없음**)
  - `docs/위임로그/김재민.md` → `submit/위임로그_김재민.md`
  - `docs/presentation/김재민_포트폴리오_발표.pdf` → `submit/김재민_포트폴리오_발표.pdf`

## 지킬 규칙
- `CLAUDE.md` 3장 1~6번 전 규칙 준수(실제 AI 사용 시각 `HH:MM`·`하루`·`새벽`·`몇 분` 등 작업 소요 시간 0건, 금지어·이모지(매트릭스 판정 기호 `⭕`·`△`·`❌`만 허용)·타인 실명·전화번호·집 주소·키 0건).
- 소유 파일 외 수정 금지, `git commit` 및 `git push` 금지.

## 완료 기준
- `ls -1 submit/` 결과가 정확히 7개 파일이고, `역량매트릭스_김재민.md`와 `최종기획_김재민.md` 파일명에 `발표`가 없다.
- 복사본 6개가 원본과 `cmp`로 바이트 단위 일치한다.
- `README.md` 표 4열, `docs/위임로그/김재민.md` 표 6열 15행 열 수 일치 및 모든 상대 링크 존재 확인.
- 자가 grep(키·토큰·전화번호·공개용 외 다른 이메일·`HH:MM`·일 단위 미만 작업 표현·금지어·이모지) CLEAN (`README.md` 점검 명령 문자열 외 0건).

## 보고 형식
1. `README.md`·`docs/위임로그/김재민.md` 갱신 요약 (열 수·행 수 포함)
2. `submit/` 7개 파일 목록, 파일 크기, `cmp` 바이트 일치 검증 결과
3. 상대 링크 점검 및 자가 grep 결과

Placement: this machine (local), the user's workspace is local.
