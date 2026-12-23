/**
 * 사이트에 쓰는 실제 화면 캡처 목록. 파일은 public/images/ 아래에 있다.
 * 원본(읽기 전용)에서 복사만 했고 화면 내용은 고치지 않았다.
 * - Travill 2차: travill 레포 docs/screenshots/ (430x932 모바일 화면)
 * - Travill 1차: wanted 레포 docs/presentation/img/ (488x924 모바일 화면)
 * 케이스 머리말의 cover 경로도 이 목록에서 크기를 찾는다.
 */

export type Screen = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export const screens = {
  v2Upload: {
    src: "/images/travill-v2/03-upload.png",
    width: 430,
    height: 932,
    alt: "Travill 2차 결제 내역 화면. 영수증 7장을 올리자 3장씩 읽는 중으로 표시된다",
  },
  v2Expenses: {
    src: "/images/travill-v2/04-expenses.png",
    width: 430,
    height: 932,
    alt: "Travill 2차 결제 내역 화면. 날짜별로 묶인 결제 7건과 합계 477,000원",
  },
  v2Settle: {
    src: "/images/travill-v2/07-settle.png",
    width: 430,
    height: 932,
    alt: "Travill 2차 정산 화면. 누가 누구에게 얼마를 보낼지와 사람별 금액",
  },
  v2NotReceipt: {
    src: "/images/travill-v2/10-defense-not-receipt.png",
    width: 430,
    height: 932,
    alt: "Travill 2차 오류 안내 화면. 영수증이 아닌 사진을 올리면 직접 입력을 안내한다",
  },
  v1Start: {
    src: "/images/travill-v1/start.png",
    width: 488,
    height: 924,
    alt: "Travill 1차 시작 화면. 영수증 올리기부터 여행 돌아보기까지 4단계 안내",
  },
  v1Trip: {
    src: "/images/travill-v1/trip.png",
    width: 488,
    height: 924,
    alt: "Travill 1차 정산 결과의 여행 돌아보기 화면. 결제 13번 요약과 지도",
  },
} satisfies Record<string, Screen>;

const bySrc = new Map<string, Screen>(Object.values(screens).map((screen) => [screen.src, screen]));

/** 케이스 머리말 cover 경로로 화면 정보를 찾는다. 목록에 없는 경로는 null. */
export function findScreen(src: string): Screen | null {
  return bySrc.get(src) ?? null;
}
