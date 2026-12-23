/**
 * 케이스 상세에 쓰는 실제 화면 캡처(케이스마다 한 장). 파일은 public/images/ 아래에 있다.
 * 원본(읽기 전용)에서 복사만 했고 화면 내용은 고치지 않았다.
 * - Travill 2차: travill 레포 docs/screenshots/07-settle.png (430x932)
 * - Travill 1차: wanted 레포 docs/presentation/img/start.png (488x924)
 * 케이스 머리말의 cover 경로로 이 목록에서 크기를 찾는다.
 */

export type Screen = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

const screens: Screen[] = [
  {
    src: "/images/travill-v2/07-settle.png",
    width: 430,
    height: 932,
    alt: "Travill 2차 정산 화면. 누가 누구에게 얼마를 보낼지와 사람별 금액",
  },
  {
    src: "/images/travill-v1/start.png",
    width: 488,
    height: 924,
    alt: "Travill 1차 시작 화면. 영수증 올리기부터 여행 돌아보기까지 4단계 안내",
  },
];

const bySrc = new Map<string, Screen>(screens.map((screen) => [screen.src, screen]));

/** 케이스 머리말 cover 경로로 화면 정보를 찾는다. 목록에 없는 경로는 null. */
export function findScreen(src: string): Screen | null {
  return bySrc.get(src) ?? null;
}
