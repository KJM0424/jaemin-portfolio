# T0-fix: 실제 AI 사용 시각·작업 시간 제거 및 규칙 반영

## 목표
사용자 신규 지시("위임로그 같이 실제 AI 사용한 시간은 다 빼주고 앞으로도 넣지 마")를 프로젝트 공통 규칙과 기존 초안 문서에 일괄 반영한다.

## 읽을 파일
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/brand.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v2.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v1.md` (읽기 확인만 — 실제 AI 사용 시각·작업 시간이 없으면 수정하지 않는다)

## 수정할 파일 (소유권)
- `/Users/woals/Desktop/취업준비/portfolio-site/CLAUDE.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/brand.md`
- `/Users/woals/Desktop/취업준비/portfolio-site/content/cases/travill-v2.md`
- 위 3개 파일만 수정한다. `docs/ai-log.md`, `docs/역량매트릭스_김재민.md`, `src/**`, `prompts/**`, `content/cases/travill-v1.md`는 건드리지 않는다.

## 정확한 수정 사항
1. **`CLAUDE.md` 3장 ("반드시 지킬 규칙")에 6번 항목 추가**:
   - `6. **실제 AI 사용 시각·작업 시간을 쓰지 않는다.** 위임 로그, AI 기록, 케이스, README, 발표 자료 어디에도 작업 시각(예: 12:43, 02:39), "하루 동안", "새벽부터 낮까지" 같은 실제 AI 작업 시간을 적지 않는다. 서비스 성능 수치(예: 첫 인식 14.7초 → 5.8초)와 프로젝트 월·일 단위 기간(예: 2026.12, 2026.11.01 ~ 11.03)은 예외다.`
   - (참고: 1장 8줄의 마감 `2026-12-23(수) 09:50`은 제출 마감 시각이므로 그대로 둔다.)
2. **`brand.md`**:
   - 128줄 장 번호 오기 수정: `DESIGN.md` 7장 → `DESIGN.md` 6장.
   - 146줄 실제 AI 작업 시각 제거: ``docs/ai-log.md` 02:39 행` → ``docs/ai-log.md` 지연 조사 행`.
   - 그 외 문서 전체에 `HH:MM`, `하루 동안`, `(하루)`, `새벽부터` 같은 실제 AI 사용 시간이 남아 있는지 확인하고 있으면 제거한다.
3. **`content/cases/travill-v2.md`**:
   - 5줄: `period: "2026.12.01 (하루)"` → `period: "2026.12"`.
   - 78줄: `2026년 12월 1일 하루 동안 진행했습니다. Claude Fable 메인 세션이` → `Claude Fable 메인 세션이`.
   - 그 외 문서 전체에 `HH:MM`, `하루 동안`, `(하루)`, `새벽부터` 등 실제 AI 사용 시간이 남아 있는지 확인하고 있으면 제거한다.
   - **주의**: 서비스 성능 측정 지표(`14.7초 → 5.8초`, `5.9~6.7초 → 4.6~5.5초`, `2.0~2.6초`, `5초 자동 갱신`, `분당 10장·하루 300장` 등)는 기술 증거이므로 절대 지우지 않는다.

## 지킬 규칙
- 소유 파일 3개 외 수정 금지.
- `git push` 금지.
- 다른 문장이나 숫자는 임의로 바꾸지 않는다.

## 완료 기준
- 3개 파일 수정 완료.
- `grep -rnE "([0-9]{1,2}:[0-9]{2}|하루 동안|\(하루\)|새벽부터)" CLAUDE.md brand.md content/cases/travill-v2.md content/cases/travill-v1.md` 결과에 `CLAUDE.md:8` (제출 마감) 외 0건 확인. (예시 문구인 6번 규칙 설명의 `12:43, 02:39`도 아예 일반 표현 `HH:MM 형식 작업 시각`으로 적어 grep 자체에서 깔끔하게 0건이 나오게 하는 것을 권장!)

## 보고 형식
1. 수정한 파일별 변경 전/후 요약
2. `travill-v1.md` 점검 결과(실제 AI 작업 시간 없음 확인)
3. grep 검증 출력 결과

Placement: this machine (local), the user's workspace is local.
