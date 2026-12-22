/**
 * 첫 화면 프로젝트 목록(캠프 3칸). 위에서부터 최신 순서로 보여 준다.
 * slug는 content/cases/<slug>.md 파일 이름과 같아야 한다.
 * 숫자는 케이스 원고(content/cases/*.md)에 출처가 있는 값만 쓴다.
 */

export type ProjectRow = {
  slug: string;
  title: string;
  /** 왼쪽 메타 칸: 기간(월 단위) 또는 상태 */
  meta: string;
  /** 무엇인지 한 줄 */
  description: string;
  /** 담백한 수치 한 줄. 없으면 표시하지 않는다. */
  facts?: string;
};

export const projects: ProjectRow[] = [
  {
    slug: "travill-v2",
    title: "Travill 2차",
    meta: "2026.12",
    description: "링크 하나로 함께 보는 여행 정산 (Next.js, FastAPI, Supabase)",
    facts: "생성 13장 92.3%, 사진 5장 100%, 첫 인식 14.7초에서 5.8초로 단축, 테스트 348건과 73건",
  },
  {
    slug: "travill-v1",
    title: "Travill 1차",
    meta: "2026.11",
    description: "여행 영수증 AI 정산 MVP (Python, Streamlit, Gemini / Ollama)",
    facts: "지시문 수정으로 핵심 3필드 76.9%에서 92.3%로 개선, 테스트 404건",
  },
  {
    slug: "final",
    title: "최종 프로젝트",
    meta: "준비 중",
    description: "출처를 확인하고 답하는 규정 상담 에이전트와 평가 게이트 (임시 주제, 3주 기획)",
  },
];
