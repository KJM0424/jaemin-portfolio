# T8-strip-dates-presentation: 발표 자료 PDF 달력 날짜 제거 및 재출력

## 목표
사용자 지시("제출할 문서에 날짜 다 지우라고")에 따라 `docs/presentation/index.html`에서 달력 날짜(`2024`~`2027`, `12/14`, `N월 N일`, `작성일`, `시작일` 등)를 전부 제거하고, PDF(`docs/presentation/김재민_포트폴리오_발표.pdf`), 검수용 PNG 10장, `submit/김재민_포트폴리오_발표.pdf` 사본을 다시 생성한다.
분수(`11/13`, `12/13`, `5/5`), 쪽 번호(`1 / 10` ~ `10 / 10`), 시간 배분(`1분`, `2분 30초`), 상대 기간(`3주`, `1~3주차`)은 유지한다.

## 읽을 파일
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/presentation/index.html`

## 만들/수정할 파일 (소유권)
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/presentation/index.html`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/presentation/김재민_포트폴리오_발표.pdf`
- `/Users/woals/Desktop/취업준비/portfolio-site/docs/presentation/slides/slide-01.png` ~ `slide-10.png`
- `/Users/woals/Desktop/취업준비/portfolio-site/submit/김재민_포트폴리오_발표.pdf`

**절대 건드리지 말 것**: 위 소유 파일 밖의 모든 파일.

## 세부 지시
1. `docs/presentation/index.html`에서 달력 날짜 제거:
   - 4쪽(230행): `2024년 8월 1일에 종료된 서비스` → `이미 종료된 서비스`
   - 8쪽(364행): `12/14 현직 백엔드 멘토링:` → `현직 백엔드 멘토링:`
   - 8쪽(365행): `12/14 멘토링:` → `현직 백엔드 멘토링:`
   - 나머지 1~10쪽 전체에 달력 날짜(`20[0-9]{2}`, `MM/DD`, `N월`, `작성일`, `시작일`)가 남아 있지 않은지 전수 확인한다.
   - 기존 디자인 토큰(시안 3 딥 슬레이트), 로컬 Pretendard, 단색 필터(`grayscale(1) brightness(0.35)`), 10쪽 `[주제 미정 — 확정 후 기입]` 빈칸 틀은 그대로 유지한다.
2. `/opt/anaconda3/bin/python3` Playwright 스크립트(`/tmp` 임시 파일로 실행 후 삭제)로 재생성 및 검증:
   - `1280x720` 뷰포트에서 `file://`로 `index.html` 로드, `Pretendard` 로드 확인.
   - 10개 `.slide` 모두 `scrollHeight <= clientHeight + 2`, `scrollWidth <= clientWidth + 2` 검증(overflow 0건).
   - `docs/presentation/김재민_포트폴리오_발표.pdf` 내보내기(`width="1280px"`, `height="720px"`, `print_background=True`, `prefer_css_page_size=True`), 페이지 수 정확히 10쪽 확인.
   - `docs/presentation/slides/slide-01.png` ~ `slide-10.png` 재캡처.
3. 새 PDF를 `submit/김재민_포트폴리오_발표.pdf`로 복사(`cp`)하고 `cmp` 바이트 일치를 확인한다.
4. 자가 grep으로 `docs/presentation/index.html`의 달력 날짜·민감정보·타인 실명·AI 작업 시각·금지어 0건을 확인한다.

## 지킬 규칙
- `CLAUDE.md` 3장 1~6번 전 규칙 준수.
- 소유 파일 외 수정 금지, `git commit` 및 `git push` 금지.

## 보고 형식
1. `index.html` 수정 줄 요약
2. 폰트 로드, 10쪽 overflow 검사, PDF 페이지 수·크기, `submit/` `cmp` 바이트 일치 결과
3. 달력 날짜·보안·금지어 grep 결과

Placement: this machine (local), the user's workspace is local.
