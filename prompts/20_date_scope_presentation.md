# T9-date-scope-presentation: 발표 자료 날짜 제거 범위 정정과 재출력

## 배경
T8-strip-dates-presentation에서 달력 날짜를 전부 지웠다. 사용자가 범위를 정정했다.

> 날짜 지우란 게 이번 3차 프로젝트 준비할 때 내 준비 진행할 때 날짜 적은 걸 말한 거임. 다른 건 날짜 써도 됨.

- **지운 채로 둘 것 (3차 프로젝트 준비 진행 날짜)**: `12/14` 멘토링 날짜.
- **되돌릴 것 (그 밖의 날짜)**: 서비스 종료일 `2024년 8월 1일`.

기준은 현재 `HEAD`(커밋 `567a9b5`)의 문장이다. 되돌릴 때 새 문장을 지어 쓰지 않고 `HEAD` 원문을 그대로 쓴다.

## 읽을 파일
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/presentation/index.html`

## 소유 파일 (이 목록 밖은 고치지 않는다)
- `docs/presentation/index.html`
- `docs/presentation/김재민_포트폴리오_발표.pdf`
- `docs/presentation/slides/slide-01.png` ~ `slide-10.png`
- `submit/김재민_포트폴리오_발표.pdf`

**절대 건드리지 말 것**: 위 4종 밖의 모든 파일. 다른 작업자가 같은 시간에 `brand.md`, `DESIGN.md`, `docs/*.md`, `content/**`, `src/**`, `submit/*.md`를 작업한다.

## 작업

작업 디렉토리: `/Users/woals/Desktop/취업준비/portfolio-site`

1. `docs/presentation/index.html` 230행만 `HEAD` 원문으로 되돌린다.
   - `<td>이미 종료된 서비스</td>` → `<td>2024년 8월 1일에 종료된 서비스</td>`
   - 364행·365행의 `현직 백엔드 멘토링:`은 지금 상태 그대로 둔다(`12/14`는 지운 채 유지).
   - 완료 기준: `git diff -U0 HEAD -- docs/presentation/index.html`에 364·365행 두 줄 변경만 남는다.
   - 디자인 토큰, 로컬 Pretendard, grayscale 필터, 10쪽 `[주제 미정 — 확정 후 기입]` 틀은 건드리지 않는다.
2. T8과 같은 방법으로 다시 출력하고 검증한다(`/opt/anaconda3/bin/python3` Playwright, 스크립트는 `/tmp`에 두고 끝나면 삭제).
   - `1280x720` 뷰포트, `file://` 로드, `Pretendard` 로드 확인.
   - `.slide` 10개 모두 `scrollHeight <= clientHeight + 2`, `scrollWidth <= clientWidth + 2`(overflow 0건). 4쪽 표의 마지막 줄이 길어지므로 4쪽 넘침과 줄바꿈을 PNG로 직접 확인한다.
   - `docs/presentation/김재민_포트폴리오_발표.pdf` 내보내기(`width="1280px"`, `height="720px"`, `print_background=True`, `prefer_css_page_size=True`), 정확히 10쪽.
   - `docs/presentation/slides/slide-01.png` ~ `slide-10.png` 재캡처.
3. 새 PDF를 `submit/김재민_포트폴리오_발표.pdf`로 `cp`하고 `cmp` 바이트 일치를 확인한다.
4. `index.html` grep: 준비 진행 날짜 `12/(14|2[0-9])|2026-12-(1[0-9]|2[0-9])|작성일|작성: ?20` 0건(`12/13`은 정확도 분수), 민감정보·타인 실명·AI 작업 시각·금지어 0건.

## 지킬 규칙
- `CLAUDE.md` 3장 1~6번 전 규칙 준수.
- 소유 파일 외 수정 금지, `git add`·`git commit`·`git push` 금지.

## 보고 형식
1. `index.html`의 `git diff -U0 HEAD` 결과(남은 줄)
2. 폰트 로드, 10쪽 overflow 검사, 4쪽 PNG 확인 결과, PDF 쪽수·크기, `submit/` `cmp` 결과
3. 준비 진행 날짜·보안·금지어 grep 결과
