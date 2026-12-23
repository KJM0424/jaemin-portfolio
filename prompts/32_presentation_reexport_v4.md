# T12-presentation 후속: 사이트 4판 최종 캡처로 3쪽을 다시 출력

레포: `/Users/woals/Desktop/취업준비/portfolio-site`

## 배경
사이트 4판 작업이 끝났고 오케스트레이터가 빌드와 화면을 확인했다. `docs/screenshots/desktop-home-1440-fold.png`(1440x900)가 최종 첫 화면이다: 이름과 직군, 한 줄 소개, 소개 문단, 대표 역량 3개, "프로젝트" 제목이 보이고 이미지는 없다.

10쪽 1차 출력은 오케스트레이터가 확인했고 글은 고칠 곳이 없다. 3쪽 이미지가 최종 캡처로 찍히도록 다시 출력만 한다.

## 작업
1. `index.html`은 고치지 않는다(3쪽 이미지는 이미 그 파일을 가리킨다). 3쪽 틀 안에서 캡처가 좌우 잘림 없이 보이는지만 확인한다.
2. 다시 출력: 이미지 `naturalWidth > 0`, `.slide` 10개 overflow 0건, PNG 10장 다시 찍기, 3쪽 PNG를 직접 열어 최종 화면인지 확인, PDF 10쪽, `submit/` 복사와 `cmp` 일치.

## 지킬 규칙
소유 파일(`docs/presentation/**`, `submit/김재민_포트폴리오_발표.pdf`) 외 수정 금지. `git add`, `git commit`, `git push` 금지.

## 보고 형식
검증 결과 한 문단(overflow, PDF 쪽수와 크기, `cmp`, 3쪽 화면 확인).
