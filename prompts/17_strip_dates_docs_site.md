# T8-strip-dates-docs-site: 제출 문서·사이트·영상대본 달력 날짜 전체 제거

## 목표
사용자 지시("제출할 문서에 날짜 다 지우라고")에 따라 제출 문서 원본, `submit/` 사본 5개, 포트폴리오 사이트, 케이스 원고, 영상 대본에서 **달력 날짜(`2024`~`2027`, `12/22`, `12/14`, `2026.12`, `2026.11`, `작성일`, `작성: ...`, `시작일` 날짜 표기 등)**를 전부 제거한다.
분수(`10/13`, `11/13`, `12/13`, `5/5`), 상대 기간(`3일`, `3주`, `1~3주차`), 성능 수치(`14.7초`, `5.8초`), 영상 재생 구간(`0:00 ~ 0:40`)은 날짜가 아니므로 유지한다.

## 읽을 파일 (먼저 확인)
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- 아래 수정 대상 파일 10개

## 만들/수정할 파일 (소유권)
- `/Users/woals/Desktop/취업준비/portfolio-site/brand.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/DESIGN.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/역량매트릭스_김재민.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/최종기획_김재민.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/위임로그/김재민.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/영상대본.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/src/data/projects.ts`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v1.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v2.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/_template.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/screenshots/**` (갱신할 4장)
- `/Users/woals/Desktop/취업준비/portfolio-site/submit/brand.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/submit/DESIGN.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/submit/역량매트릭스_김재민.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/submit/최종기획_김재민.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/submit/위임로그_김재민.md`

**절대 건드리지 말 것**: `docs/presentation/**`, `submit/김재민_포트폴리오_발표.pdf`, `submit/제출서.md`, `README.md`, `CLAUDE.md`, `docs/ai-log.md`, `prompts/**`, `src/app/fonts/Pretendard-LICENSE.txt`.

## 파일별 수정 지시

1. **`brand.md`**
   - 모든 `12/22`, `작성: 2026-12-22.`, `12/14`, `2026-12-21본` 날짜 표기를 자연스럽게 제거한다.
   - 예: `12/22 개편:` → `개편:`, `작성: 2026-12-22. ` → 삭제, `12/14 멘토 피드백` → `현직 백엔드 멘토 피드백`, `최신 이력서(2026-12-21본)` → `최신 이력서`, `본인 이력서 2026-12-21본` → `본인 최신 이력서`, `### 12/14 멘토 피드백 반영` → `### 현직 백엔드 멘토 피드백 반영`, `(12/22 추가)` → `(추가)`, `(12/22 개편, 사이트에 씀)` → `(개편본, 사이트에 씀)`, `(12/22 이전 사이트 문장, 지금은 쓰지 않음)` → `(개편 전 사이트 문장, 지금은 쓰지 않음)`, `(12/22 개편)` → `(개편본)`.
   - 그 외 문장·숫자·출처는 건드리지 않는다.

2. **`DESIGN.md`**
   - 3행 `(12/22 단일 컬럼 엔지니어링 문서형, ...)` → `(단일 컬럼 엔지니어링 문서형, ...)`
   - 4행 `작성: 2026-12-22. ` 삭제.
   - 13행 `### 12/22 개편에서 걷어낸 것` → `### 개편에서 걷어낸 것`
   - 5장 구조 그림(202, 206행)의 `2026.12` → `2차`, `2026.11` → `1차` (칸 정렬 유지).

3. **`docs/역량매트릭스_김재민.md`**
   - 9행 `| 작성일 | 2026-12-22 |` 삭제.
   - 29행 `서류 마감 2027-01-31` 삭제(문장 끝 마침표·공백 정리).
   - 33행 `서류 마감 2026-12-31` 삭제(문장 끝 마침표·공백 정리).
   - 94행 `애자일소다 서류 마감(2027-01-31) 전에 결과를 낼 수 있습니다.` → `애자일소다 서류 마감 전에 결과를 낼 수 있습니다.`
   - 136행 `테이텀의 서류 마감이 2026-12-31이라 3주 결과를 그 지원에 쓸 수 없고` → `테이텀의 서류 마감이 3주보다 빨라 3주 결과를 그 지원에 쓸 수 없고`
   - 144행 `보류 (테이텀 마감 2026-12-31)` → `보류 (테이텀 서류 마감 임박)`
   - 69행 `시작일은 [확인 필요]입니다.` 문장 제거.
   - 149행 `- 최종 프로젝트 시작일` 줄 제거.

4. **`docs/최종기획_김재민.md`**
   - 51행 `시작일: [확인 필요]` 줄(및 불필요한 이중 빈 줄) 제거.

5. **`docs/위임로그/김재민.md`**
   - 25행 `` `travill-v2.md` 기간을 `2026.12`로 바꾸고 일 단위 미만 작업 표현 제거 `` → `` `travill-v2.md`에서 일 단위 미만 작업 표현 제거 ``
   - 15행 전체와 나머지 구역에 남은 달력 날짜가 없는지 grep으로 전수 확인.

6. **`src/data/projects.ts`**
   - `meta: "2026.12"` → `meta: "2차"`
   - `meta: "2026.11"` → `meta: "1차"`
   - `최종 프로젝트`의 `준비 중`은 유지.

7. **`content/cases/travill-v2.md`**
   - `period: "2026.12"` → `period: "2차 프로젝트"`
   - `2024년 8월 1일에 종료된 서비스`(2곳: 72행, 98행) → `이미 종료된 서비스`
   - 170행 `2026년 12월 1일 기준 백엔드 pytest` → `백엔드 pytest`

8. **`content/cases/travill-v1.md`**
   - `period: "2026.11.01 ~ 2026.11.03"` → `period: "1차 프로젝트 (3일)"`
   - 40행 `개발 기간은 3일(2026-11-01 ~ 11-03)이었습니다.` → `개발 기간은 3일이었습니다.`
   - 119~120행의 날짜·시각 리터럴 제거(자연스러운 설명으로 교체):
     - `| 호텔 예약 캡처 | 결제일 \`2026-10-11\` | \`2026-10-11T15:00\` | 체크인 시각을 결제 시각으로 읽음 |` → `| 호텔 예약 캡처 | 결제 날짜만 표기 | 체크인 날짜와 시각으로 인식 | 체크인 시각을 결제 시각으로 읽음 |`
     - `| 렌터카 예약 캡처 | 결제일 \`2026-10-10\` | \`2026-10-10T09:00\` | 대여 시각을 결제 시각으로 읽음 |` → `| 렌터카 예약 캡처 | 결제 날짜만 표기 | 대여 날짜와 시각으로 인식 | 대여 시각을 결제 시각으로 읽음 |`

9. **`content/cases/_template.md`**
   - 7행 주석 `# 예: 2026.00 ~ 2026.00. 원본 기록으로 확인한 날짜만 쓴다` → `# 예: 1차 프로젝트 (3일). 원본 기록으로 확인한 기간만 쓴다`

10. **`docs/영상대본.md`**
    - 35행 ``각 줄 왼쪽의 `2026.12`, `2026.11`, `준비 중` 표시도 함께 지나간다`` → ``각 줄 왼쪽의 `2차`, `1차`, `준비 중` 표시도 함께 지나간다``
    - 순수 대본과 글자 수(738자)는 바꾸지 않는다.

## `submit/` 사본 동기화
위 1~10번 수정이 **모두 끝난 뒤** 아래 5개 원본을 `submit/`에 덮어쓰기 복사(`cp`)하고 `cmp`로 바이트 일치를 확인한다:
- `brand.md` → `submit/brand.md`
- `DESIGN.md` → `submit/DESIGN.md`
- `docs/역량매트릭스_김재민.md` → `submit/역량매트릭스_김재민.md`
- `docs/최종기획_김재민.md` → `submit/최종기획_김재민.md`
- `docs/위임로그/김재민.md` → `submit/위임로그_김재민.md`

## 빌드·스크린샷·전수 검증
- 작업 디렉토리: `/Users/woals/Desktop/취업준비/portfolio-site`
- `npx tsc --noEmit && npm run lint && npm run build` 모두 exit 0 확인.
- `next start -p 3110` 임시 백그라운드 실행 후 `/opt/anaconda3/bin/python3` Playwright로 확인:
  - `/`, `/cases/travill-v2`, `/cases/travill-v1`에서 `1440x900`·`390x844` 가로 넘침 0건, 콘솔 에러 0건, 첫 화면 좌측 메타가 `2차`, `1차`, `준비 중`으로 보이고 달력 날짜(`2026`)가 DOM 텍스트에 0건인지 확인.
  - 스크린샷 4장 갱신: `docs/screenshots/desktop-home-1440.png`, `mobile-home-390.png`, `desktop-v2-1440.png`, `mobile-v2-390.png` (`full_page=True`).
  - 검증 후 반드시 임시 `next start` 프로세스를 종료하고 `3110` 포트가 닫힌 것을 확인.
- 수정한 모든 파일(원본 + `submit/` 5개)에 대해 달력 날짜 grep(`20[0-9]{2}`, `[0-9]{1,2}/[0-9]{1,2}`, `[0-9]{1,2}월`, `작성일`, `시작일`) 0건(분수 `10/13`, `11/13`, `12/13`, `5/5`, `1/4` 등만 예외) 및 민감정보·타인 실명·AI 작업 시각·금지어 grep CLEAN 확인.

## 지킬 규칙
- `CLAUDE.md` 3장 1~6번 전 규칙 준수.
- 소유 파일 외 수정 금지, `git commit` 및 `git push` 금지.

## 보고 형식
1. 파일별 날짜 제거 요약 (10개 원본)
2. `submit/` 5개 복사 및 `cmp` 바이트 일치 결과
3. `tsc`·`lint`·`build`·Playwright·DOM `2026` 0건·포트 3110 종료 결과
4. 전수 날짜 grep 및 보안·금지어 grep 결과

Placement: this machine (local), the user's workspace is local.
