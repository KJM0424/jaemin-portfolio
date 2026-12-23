# T11-presentation 후속: 사이트 3판 캡처로 4쪽과 5쪽을 바꿔 다시 출력

레포: `/Users/woals/Desktop/취업준비/portfolio-site`

## 배경
사이트 3판 작업이 끝나 새 캡처가 생겼다. 오케스트레이터가 빌드와 화면을 확인했다.
- `docs/screenshots/desktop-home-1440-fold.png`: 1440x900, 스크롤 전 첫 화면(이름, 직군, 한 줄 소개, Travill 2차 화면 3장, 대표 역량 3개)
- `docs/screenshots/desktop-home-1440.png`: 1440x5043, 첫 화면 전체(3판)

1차 출력의 나머지 쪽은 오케스트레이터가 11장을 모두 확인했고 고칠 곳이 없다. 이번에는 4쪽과 5쪽 이미지만 바꾼다.

## 소유 파일
이전과 같다: `docs/presentation/index.html`, `docs/presentation/img/*`, `docs/presentation/김재민_포트폴리오_발표.pdf`, `docs/presentation/slides/slide-01.png` ~ `slide-11.png`, `submit/김재민_포트폴리오_발표.pdf`. `docs/screenshots/*`는 읽기만 한다.

## 작업
1. 4쪽 오른쪽 틀: `../screenshots/desktop-home-1440-fold.png`를 직접 가리키게 하고 `onerror` 대역 코드는 지운다. 이 이미지는 16:10이라 지금 틀(세로가 긴 비율)에 `object-fit: cover`로 넣으면 좌우가 잘린다. 틀을 이미지 비율(1440:900)에 맞춰 **좌우가 잘리지 않게** 한다. 왼쪽 글 단을 조금 좁혀 이미지 틀 너비를 600px 안팎으로 키워도 된다. 한 줄 소개 글자가 읽힐 만큼 크면 좋다.
2. 5쪽 3판 틀: `../screenshots/desktop-home-1440.png`(새 3판)가 위쪽부터 보이는지 확인한다. 1판, 2판 틀과 같은 크기와 자르는 방식을 쓴다.
3. 5쪽 3판 설명 문장과 그 밖의 글은 바꾸지 않는다.
4. 다시 출력하고 검증한다: 이미지 `naturalWidth > 0`, `.slide` 11개 overflow 0건, PNG 11장 다시 찍기, 4쪽과 5쪽 PNG를 직접 열어 새 화면이 보이는지와 잘림이 없는지 확인, PDF 11쪽, `submit/` 복사와 `cmp` 일치.

## 지킬 규칙
- 소유 파일 외 수정 금지. `git add`, `git commit`, `git push` 금지. 묻지 않고 끝까지 진행한다.

## 보고 형식
1. 4쪽과 5쪽에서 바꾼 것(틀 크기 포함)
2. 검증 결과(overflow, PDF 쪽수와 크기, `cmp`)
