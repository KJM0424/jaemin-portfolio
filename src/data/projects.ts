/**
 * 첫 화면 프로젝트 카드 3칸.
 * slug는 content/cases/<slug>.md 파일 이름과 같아야 한다.
 * 숫자는 케이스 원고(content/cases/*.md)에 출처가 있는 값만 쓴다.
 */

export type ProjectMetric = {
  label: string;
  value: string;
};

export type ProjectCard = {
  slug: string;
  title: string;
  subtitle: string;
  /** 카드 본문 한두 문장 요약 */
  summary?: string;
  /** 핵심 수치. 없으면 표시하지 않는다. */
  metrics?: ProjectMetric[];
  /** 카드에 표시할 상태 배지. 없으면 표시하지 않는다. */
  badge?: string;
};

export const projects: ProjectCard[] = [
  {
    slug: "travill-v1",
    title: "Travill 1차",
    subtitle: "MVP 범위 판단 · Streamlit",
    summary: "3일 안에 로그인과 DB를 빼고 영수증 인식부터 송금 계산까지 한 흐름만 끝까지 만들었습니다.",
    metrics: [
      { label: "생성 영수증 13장 핵심 3필드", value: "76.9% → 92.3%" },
      { label: "자동 테스트", value: "404개" },
    ],
  },
  {
    slug: "travill-v2",
    title: "Travill 2차",
    subtitle: "실배포 정산 서비스 · Next.js + FastAPI + Supabase",
    summary: "1차 정산 도구를 일행이 링크 하나로 함께 보는 정산방으로 다시 설계해 배포했습니다.",
    metrics: [
      { label: "배포 서버 첫 인식", value: "14.7초 → 5.8초" },
      { label: "자동 테스트(백엔드 / 화면)", value: "348 / 67개" },
    ],
  },
  {
    slug: "final",
    title: "최종 프로젝트",
    subtitle: "타겟 공고 역량 매트릭스 기반 3주 프로젝트 기획 중",
    badge: "준비 중",
  },
];
