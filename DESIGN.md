# DESIGN.md

> 문서 상태: 확정 (팔레트 A안, Pretendard 로컬 로드 반영)
> 작성: 2026-12-22. 사이트(`src/app/globals.css`), 케이스 본문(`.prose-case`), 발표 자료(`docs/presentation/index.html`)가 이 값만 쓴다. 여기 없는 색이나 크기는 새로 만들지 않는다.

## 1. 디자인 방향

- 깔끔한 개발자 포트폴리오. Linear, Vercel, Stripe, 토스 테크 블로그 계열의 미니멀 에디토리얼(글이 주인공인 잡지형 지면) 스타일이다.
- 읽는 사람이 30초 안에 "누구인지, 무엇을 했는지, 숫자가 얼마인지"를 찾게 한다. 장식보다 정보 위계(제목 → 숫자 → 설명 순서)가 먼저다.
- 흰 바탕, 검은 글자, 강조색 하나. 여백을 넉넉히 두고 선(1px 테두리)으로만 영역을 나눈다.
- 강조색은 링크, 핵심 숫자, 현재 위치 표시에만 쓴다. 넓은 면을 강조색으로 칠하지 않는다.

## 2. 색 (3개)

색은 `--bg`(배경), `--ink`(글자), `--accent`(강조) 세 개만 정한다. 나머지는 이 셋을 섞어 만든다.

### 파생 규칙 (두 안 공통)

```css
--surface: color-mix(in srgb, var(--ink) 3%, var(--bg));   /* 카드·표 머리·코드 배경 */
--muted:   color-mix(in srgb, var(--ink) 62%, var(--bg));  /* 보조 글자(날짜, 메타, 캡션) */
--border:  color-mix(in srgb, var(--ink) 12%, var(--bg));  /* 구분선, 카드 테두리 */
```

- 파생 색을 더 만들지 않는다. 비율(3%, 62%, 12%)도 바꾸지 않는다.
- 버튼처럼 강조색 면 위에 글자를 올릴 때는 글자색으로 `--bg`를 쓴다.

### 팔레트 A안 (확정)

| 토큰 | 값 | 이름 |
|---|---|---|
| `--bg` | `#FAFAF9` | 오프화이트 |
| `--ink` | `#18181B` | 딥 차콜 |
| `--accent` | `#0F766E` | 딥 틸 |
| `--surface` (파생) | `#F3F3F2` | |
| `--muted` (파생) | `#6E6E6F` | |
| `--border` (파생) | `#DFDFDE` | |

고른 이유: GitHub 프로필 README의 초록 계열(틸) 색과 이어져, 프로필에서 사이트로 넘어와도 같은 사람의 자료로 읽힌다. 순백보다 살짝 따뜻한 바탕이라 긴 케이스 글을 읽을 때 눈부심이 적다.

### 팔레트 B안 (쓰지 않음, 비교용 기록)

| 토큰 | 값 | 이름 |
|---|---|---|
| `--bg` | `#FFFFFF` | 화이트 |
| `--ink` | `#111827` | 딥 슬레이트 |
| `--accent` | `#2563EB` | 코발트 |
| `--surface` (파생) | `#F8F8F9` | |
| `--muted` (파생) | `#6B7079` | |
| `--border` (파생) | `#E2E3E5` | |

성격: Vercel·토스 계열의 차가운 테크 인상. 파란 링크가 익숙해 누르는 곳이 바로 보인다. 다만 흔한 조합이라 GitHub 프로필 색과는 이어지지 않는다.

### 글자 대비율 (WCAG 2.x 상대 휘도 공식으로 직접 계산)

`color-mix(in srgb)`는 sRGB 값을 그대로 섞으므로 파생 색도 같은 방식으로 섞어 계산했다. 본문 크기 글자의 AA 기준은 4.5:1이다.

| 조합 | 쓰는 곳 | A안 | B안 | AA 4.5:1 |
|---|---|---|---|---|
| `--ink` / `--bg` | 본문, 제목 | 16.96 | 17.74 | 통과 |
| `--ink` / `--surface` | 카드·표 안 본문 | 15.96 | 16.71 | 통과 |
| `--accent` / `--bg` | 링크, 강조 숫자 | 5.24 | 5.17 | 통과 |
| `--accent` / `--surface` | 카드 안 링크 | 4.93 | 4.87 | 통과 |
| `--muted` / `--bg` | 날짜, 메타, 캡션 | 4.88 | 4.98 | 통과 |
| `--muted` / `--surface` | 카드 안 메타 | 4.59 | 4.69 | 통과 |
| `--bg` / `--accent` | 강조색 버튼 위 글자 | 5.24 | 5.17 | 통과 |
| `--border` / `--bg` | 구분선(글자 아님) | 1.28 | 1.28 | 해당 없음 |

- 두 안 모두 글자 조합은 AA를 넘는다. 가장 낮은 값은 카드 안 보조 글자(A안 4.59, B안 4.69)라 `--muted`를 이보다 옅게 만들지 않는다.
- `--border`는 장식 선이라 글자 대비 기준을 받지 않는다. 입력칸 테두리처럼 모양을 알아봐야 하는 선에는 `--border` 대신 `--muted`를 쓴다(비텍스트 3:1 기준).

확정: 팔레트 A안. `src/app/globals.css` `:root`에 `--bg: #FAFAF9`, `--ink: #18181B`, `--accent: #0F766E`로 반영했다.

## 3. 글꼴

| 용도 | 글꼴 스택 |
|---|---|
| 본문·제목 | `"Pretendard", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", "Segoe UI", Roboto, sans-serif` |
| 코드·숫자 | `"JetBrains Mono", "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace` |

- Pretendard는 대부분 컴퓨터에 깔려 있지 않아 레포 안 파일로 불러온다. 아래 글꼴 A안으로 확정했다.
  - **글꼴 A안 (확정)**: Pretendard 웹 글꼴 파일을 레포 안에 두고 `next/font/local`로 불러온다. 어느 기기에서나 같은 모양으로 보이고 외부 CDN 호출이 없다.
  - 글꼴 B안 (쓰지 않음): 불러오지 않고 위 스택 그대로 둔다. 맥에서는 Apple SD Gothic Neo, 윈도우에서는 Noto Sans KR 또는 맑은 고딕으로 보인다.
  - 확정: 글꼴 A안. `src/app/fonts/PretendardVariable.woff2`(SIL OFL 1.1, 같은 폴더 `Pretendard-LICENSE.txt`)를 `src/app/layout.tsx`에서 `next/font/local`로 불러와 `--font-pretendard` 변수로 연결하고, 본문 스택 맨 앞에 `var(--font-pretendard)`를 둔다.
- JetBrains Mono는 불러오지 않는다. 없으면 SFMono-Regular, Menlo 순서로 넘어간다.
- 수치 비교표(정확도, 지연 시간, 테스트 수)에는 `font-variant-numeric: tabular-nums`를 적용해 자릿수를 세로로 맞춘다.
- 한글 줄바꿈은 `word-break: keep-all`을 유지한다(지금 `globals.css`와 같음).

## 4. 글자 크기 단계 (Type Scale)

기준 크기는 16px(1rem)이다. 아래 7단계 밖의 크기는 쓰지 않는다.

| 단계 | rem / px (1440px) | rem / px (390px) | line-height | font-weight | letter-spacing | 쓰는 곳 |
|---|---|---|---|---|---|---|
| Display / H1 | 2.5rem / 40px | 2rem / 32px | 1.25 | 700 | -0.02em | 첫 화면 이름·한 줄 소개, 케이스 제목 |
| H2 | 1.75rem / 28px | 1.5rem / 24px | 1.35 | 700 | -0.01em | 섹션 제목(대표 역량, 프로젝트) |
| H3 | 1.375rem / 22px | 1.25rem / 20px | 1.4 | 700 | -0.01em | 카드 제목, 케이스 본문 `h2` |
| H4 / Lead | 1.125rem / 18px | 1.0625rem / 17px | 1.5 | 600 | 0 | 케이스 본문 `h3`, 소개 첫 문단 |
| Body | 1rem / 16px | 1rem / 16px | 1.7 (케이스 본문 1.8) | 400 | 0 | 본문 |
| Small / Meta | 0.875rem / 14px | 0.875rem / 14px | 1.5 | 400 (라벨은 500) | 0 | 날짜, 기술 태그, 캡션, 표 |
| Code | 0.875rem / 14px (인라인은 0.875em) | 0.875rem / 14px | 1.6 | 400 | 0 | 코드 블록, 인라인 코드 |

- 390px 값은 `md`(768px) 미만에서 쓴다. `clamp()`로 이어도 되지만 양 끝 값은 위 표와 같아야 한다.
- 강조 숫자(예: `76.9% → 92.3%`)는 새 크기를 만들지 않고 H3 크기 + `--accent` + `tabular-nums`로 쓴다.
- 굵기는 400, 500, 600, 700 네 가지만 쓴다.

### 케이스 본문(`.prose-case`) 대응

| 마크다운 | 단계 |
|---|---|
| `h2` | H3 (1.375rem) |
| `h3` | H4 (1.125rem) |
| 본문 | Body, line-height 1.8 |
| 표 | Small (0.875rem) |
| 코드 | Code |

`globals.css`의 `.prose-case h2`(1.375rem), `h3`(1.125rem), 표 글자(0.875rem, `tabular-nums`)가 이 대응과 같다.

## 5. 여백과 레이아웃

### 폭

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--content-max` | `1120px` | 페이지 전체 폭(머리말, 그리드) |
| `--prose-max` | `720px` | 케이스 본문, 소개 글 |

- 좌우 바깥 여백: 1440px에서 32px, 390px에서 20px.

### 간격 단계

4px 단위로 아래 값만 쓴다: 4, 8, 12, 16, 24, 32, 48, 64, 96px (Tailwind `1, 2, 3, 4, 6, 8, 12, 16, 24`).

| 대상 | 1440px | 390px |
|---|---|---|
| 섹션 사이 수직 간격 | 96px | 64px |
| 섹션 제목 아래 | 32px | 24px |
| 카드 내부 패딩 | 24px | 20px |
| 카드 사이 간격(그리드 gap) | 24px | 16px |
| 문단 사이 | 16px | 16px |
| 케이스 `h2` 위 | 48px | 48px |

### 프로젝트 그리드

| 화면 | 열 |
|---|---|
| `lg`(1024px) 이상, 1440px 포함 | 3열 |
| `md`(768px) 이상 1024px 미만 | 2열 |
| 768px 미만, 390px 포함 | 1열 |

```css
.project-grid { display: grid; gap: 1rem; grid-template-columns: 1fr; }
@media (min-width: 768px)  { .project-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem; } }
@media (min-width: 1024px) { .project-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
```

### 카드

- 배경 `--bg` 또는 `--surface`, 테두리 `1px solid var(--border)`, 모서리 8px, 그림자 없음.
- 마우스를 올리면 테두리만 `--accent`로 바뀐다(`transition: border-color 150ms`). 위치·크기는 움직이지 않는다.

### 표 가로 스크롤 래퍼

넓은 표는 페이지가 아니라 감싸는 div만 가로로 스크롤한다.

```html
<div class="table-wrap"><table>...</table></div>
```

```css
.table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 6px; }
```

- 마크다운 표도 렌더링할 때 `.table-wrap`으로 감싼다. 지금 `globals.css`의 `.prose-case .table-wrap`이 이 규칙이다.
- 모서리: 카드 8px, 표·코드 블록·이미지 6px, 인라인 코드 4px. 이 셋 밖의 값은 쓰지 않는다.

## 6. 하지 말 것 (Do Not)

- 4번째 색을 새로 만들지 않는다. 파생 색(`--surface`, `--muted`, `--border`) 밖의 `color-mix`도 만들지 않는다.
- 그라데이션, 네온, 글로우 배경을 쓰지 않는다.
- 큰 drop-shadow, 마우스를 올리면 카드가 떠오르거나 커지는 애니메이션을 쓰지 않는다.
- 이모지와 장식 아이콘을 늘어놓지 않는다. 아이콘은 외부 링크 표시처럼 뜻이 있는 곳에만 쓴다.
- 기능 스크린샷을 줄줄이 나열하지 않는다. 케이스마다 핵심 화면 1~2장만 쓴다. 본인 사진을 여러 장 넣지 않는다.
- 390px 화면에서 가로 스크롤이 생기는 요소(고정 폭 표, 긴 코드 줄, 넓은 이미지)를 두지 않는다. 표와 코드는 래퍼 안에서만 스크롤한다.
- 기술 숙련도 퍼센트 막대(`85%` 같은)를 쓰지 않는다. 기술은 쓴 프로젝트와 함께 이름으로만 적는다.
- 위 7단계 밖의 글자 크기, 5장 밖의 간격·모서리 값을 쓰지 않는다.
- 3차에서는 다크 모드를 넣지 않는다. 넣을 때도 같은 3색 규칙으로 따로 정한다.

## 7. 적용 범위

세 곳이 같은 색 3개, 같은 글꼴, 같은 크기 비율을 쓴다.

| 대상 | 적용 방법 |
|---|---|
| 사이트 `src/app/globals.css` | `:root`의 `--bg`, `--ink`, `--accent`와 글꼴 스택만 확정 값으로 바꾼다. 파생 색과 `@theme inline` 연결은 지금 구조를 그대로 쓴다 |
| 케이스 본문 `.prose-case` | 4장 "케이스 본문 대응" 표를 따른다. 링크·인용 선은 `--accent`, 표·코드 배경은 `--surface` |
| 발표 자료 `docs/presentation/index.html`(PDF로 내보냄) | `:root`에 같은 3색과 파생 규칙을 그대로 복사한다. 글자 크기는 기준을 16px 대신 24px로 두고 같은 비율을 곱한다(Display 60px, H2 42px, H3 33px, H4 27px, Body 24px, Small 21px). 그래프는 `--accent`(강조 값), `--muted`(비교 값), `--ink`(축·글자)만 쓴다 |

- 확정 뒤 색이나 크기를 바꿀 때는 이 파일을 먼저 고치고, 세 곳에 같은 값을 옮긴다.
- 사이트와 발표 자료에서 이 파일에 없는 값을 찾으면 고치지 말고 보고한다.
