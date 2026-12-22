# T9-date-scope-docs-site: 날짜 제거 범위 정정 (준비 진행 날짜만 제거, 나머지 날짜 복원)

## 배경
T8-strip-dates-docs-site에서 달력 날짜를 전부 지웠다. 사용자가 범위를 정정했다.

> 날짜 지우란 게 이번 3차 프로젝트 준비할 때 내 준비 진행할 때 날짜 적은 걸 말한 거임. 다른 건 날짜 써도 됨.

- **지운 채로 둘 것 (3차 프로젝트 준비 진행 날짜)**: 문서 작성일(`작성: 2026-12-22`, `작성일` 행), `12/22 개편`·`12/22 추가`·`12/22 이전`, `12/14 멘토 피드백`, 이력서 판 날짜(`2026-12-21본`).
- **되돌릴 것 (그 밖의 날짜)**: 프로젝트 기간(`2026.12`, `2026.11`, `2026.11.01 ~ 2026.11.03`), 서비스 종료일(`2024년 8월 1일`), 테스트 기준일(`2026년 12월 1일 기준`), 영수증 예시 날짜(`2026-10-11`, `2026-10-10`), 공고 서류 마감일(`2027-01-31`, `2026-12-31`), `시작일 [확인 필요]` 빈칸, 위임로그의 `2026.12`와 `01/02/03`.

기준은 현재 `HEAD`(커밋 `567a9b5`)의 문장이다. 목표 상태는 **"`HEAD` 원문에서 준비 진행 날짜만 빠진 것"**이다. 되돌릴 때 새 문장을 지어 쓰지 않고 `HEAD` 원문을 그대로 쓴다.

## 읽을 파일
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- 이 지시문

## 소유 파일 (이 목록 밖은 고치지 않는다)
`brand.md`, `DESIGN.md`, `docs/역량매트릭스_김재민.md`, `docs/최종기획_김재민.md`, `docs/위임로그/김재민.md`, `docs/영상대본.md`, `src/data/projects.ts`, `content/cases/travill-v1.md`, `content/cases/travill-v2.md`, `content/cases/_template.md`, `docs/screenshots/**`(아래 4장), `submit/brand.md`, `submit/DESIGN.md`, `submit/역량매트릭스_김재민.md`, `submit/최종기획_김재민.md`, `submit/위임로그_김재민.md`

**절대 건드리지 말 것**: `docs/presentation/**`, `submit/김재민_포트폴리오_발표.pdf`(다른 작업자가 같은 시간에 작업한다), `submit/제출서.md`, `README.md`, `CLAUDE.md`, `docs/ai-log.md`, `prompts/**`.

## 작업

작업 디렉토리: `/Users/woals/Desktop/취업준비/portfolio-site`

### 1. `HEAD`와 바이트가 같게 통째로 되돌릴 파일 (13개)
이 파일들은 T8에서 바뀐 곳이 모두 "그 밖의 날짜"다. 작업 트리만 되돌린다(`git add`, `git commit`, `git stash`, `git reset` 금지).

```bash
git restore --source=HEAD --worktree -- \
  src/data/projects.ts \
  content/cases/_template.md content/cases/travill-v1.md content/cases/travill-v2.md \
  "docs/영상대본.md" "docs/위임로그/김재민.md" "docs/최종기획_김재민.md" \
  "submit/위임로그_김재민.md" "submit/최종기획_김재민.md" \
  docs/screenshots/desktop-home-1440.png docs/screenshots/mobile-home-390.png \
  docs/screenshots/desktop-v2-1440.png docs/screenshots/mobile-v2-390.png
```

- 스크린샷 4장은 `HEAD`본이 되돌린 화면과 같은 내용이므로 다시 찍지 않고 `HEAD`본으로 되돌린다.
- 위 13개 말고 다른 파일에는 `git restore`·`git checkout`을 쓰지 않는다.

### 2. 일부만 되돌릴 파일 (2개)

**`DESIGN.md`**: 5장 구조 그림 두 줄만 `HEAD` 원문으로 되돌린다(칸 정렬 포함).
- 202행 `2차         Travill 2차                                  H3 링크` → `2026.12     Travill 2차                                  H3 링크`
- 206행 `1차         Travill 1차 ...` → `2026.11     Travill 1차 ...`
- 3행 `(단일 컬럼 엔지니어링 문서형, ...)`, 4행(`작성: 2026-12-22. ` 삭제), 13행 `### 개편에서 걷어낸 것`은 지금 상태 그대로 둔다.
- 완료 기준: `git diff -U0 HEAD -- DESIGN.md`에 3~4행과 13행 묶음만 남는다.

**`docs/역량매트릭스_김재민.md`**: `| 작성일 | 2026-12-22 |` 행 삭제만 남기고 나머지 7곳을 `HEAD` 원문으로 되돌린다. 가장 안전한 방법은 `git restore --source=HEAD --worktree -- "docs/역량매트릭스_김재민.md"`로 되돌린 뒤 9행 `| 작성일 | 2026-12-22 |` 한 줄만 다시 지우는 것이다.
- 되돌아와야 하는 원문: 공고 표 1번 끝 `우대: 금융·규제 도메인. 서류 마감 2027-01-31 |`, 5번 끝 `서류에 경력기술서 또는 포트폴리오 필수. 서류 마감 2026-12-31 |`, `- 혼자 3주 안에 배포와 측정까지 끝냅니다. 시작일은 [확인 필요]입니다.`, `애자일소다 서류 마감(2027-01-31) 전에 결과를 낼 수 있습니다.`, `테이텀의 서류 마감이 2026-12-31이라 3주 결과를 그 지원에 쓸 수 없고`, `보류 (테이텀 마감 2026-12-31)`, `[확인 필요]` 목록의 `- 최종 프로젝트 시작일`.
- 완료 기준: `git diff -U0 HEAD -- "docs/역량매트릭스_김재민.md"`에 `-| 작성일 | 2026-12-22 |` 한 줄 삭제만 남는다.

### 3. 그대로 둘 파일
- `brand.md`, `submit/brand.md`: T8에서 바뀐 곳이 모두 준비 진행 날짜(12/22 개편, 작성일, 12/14 멘토 피드백, 이력서 2026-12-21본)라서 지금 상태를 유지한다. 고치지 않는다.

### 4. `submit/` 동기화
- `cp DESIGN.md submit/DESIGN.md`
- `cp "docs/역량매트릭스_김재민.md" "submit/역량매트릭스_김재민.md"`
- 아래 5쌍 `cmp` 바이트 일치 확인: `brand.md`, `DESIGN.md`, `docs/역량매트릭스_김재민.md`, `docs/최종기획_김재민.md`, `docs/위임로그/김재민.md` ↔ `submit/` 사본.

### 5. 검증
- `git status --short`에 1번의 13개 파일이 더 이상 나오지 않는지 확인.
- `npx tsc --noEmit && npm run lint && npm run build` 모두 exit 0.
- `next start -p 3110` 임시 실행 후 `/opt/anaconda3/bin/python3` Playwright로 확인(스크립트는 `/tmp`에 두고 끝나면 삭제):
  - `/` DOM 텍스트에 `2026.12`, `2026.11`, `준비 중`이 보인다.
  - `/cases/travill-v2`에 `2026.12`와 `2024년 8월 1일에 종료된 서비스`, `/cases/travill-v1`에 `2026.11.01 ~ 2026.11.03`이 보인다.
  - 세 주소 모두 `1440x900`·`390x844`에서 가로 넘침 0건, 콘솔 에러 0건.
  - 끝나면 임시 서버를 종료하고 `3110` 포트가 닫힌 것을 확인.
- 소유 문서 15개(스크린샷 제외)에 준비 진행 날짜가 남지 않았는지 grep: `12/(14|2[0-9])|2026-12-(1[0-9]|2[0-9])|12월 ?(1[0-9]|2[0-9])일|작성일|작성: ?20` 0건. (`12/13`은 정확도 분수라 날짜가 아니다.)
- 민감정보·타인 실명·AI 작업 시각·금지어 grep.

## 지킬 규칙
- `CLAUDE.md` 3장 1~6번 전 규칙 준수. 6번의 예외(프로젝트 월·일 단위 기간)는 그대로 유효하다.
- 소유 파일 외 수정 금지, `git add`·`git commit`·`git push` 금지.

## 보고 형식
1. 통째로 되돌린 13개 확인 결과(`git status --short`)
2. `DESIGN.md`·역량매트릭스의 `git diff -U0 HEAD` 결과 요약(남은 묶음)
3. `submit/` 5쌍 `cmp` 결과
4. `tsc`·`lint`·`build`·Playwright(날짜 표시 확인, 넘침, 콘솔)·포트 3110 종료 결과
5. 준비 진행 날짜 grep과 보안·금지어 grep 결과
