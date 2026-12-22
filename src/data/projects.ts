/**
 * 첫 화면 프로젝트 카드 3칸.
 * slug는 content/cases/<slug>.md 파일 이름과 같아야 한다.
 */

export type ProjectCard = {
  slug: string;
  title: string;
  subtitle: string;
  /** 카드에 표시할 상태 배지. 없으면 표시하지 않는다. */
  badge?: string;
};

export const projects: ProjectCard[] = [
  {
    slug: "travill-v1",
    title: "Travill 1차",
    subtitle: "MVP 범위 판단 · Streamlit",
  },
  {
    slug: "travill-v2",
    title: "Travill 2차",
    subtitle: "실배포 정산 서비스 · Next.js + FastAPI + Supabase",
  },
  {
    slug: "final",
    title: "최종 프로젝트",
    subtitle: "역량 매트릭스 기반 3주 기획",
    badge: "준비 중",
  },
];
