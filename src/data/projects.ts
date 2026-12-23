/**
 * 첫 화면 "프로젝트" 카드 데이터. 캠프 프로젝트와 이전 프로젝트가 같은 모양의 글 카드를 쓴다.
 * 캠프 프로젝트의 slug는 content/cases/<slug>.md 파일 이름과 같아야 한다.
 * 문장과 숫자는 케이스 원고(content/cases/*.md)와 오케스트레이터 지시문 그대로다. 더하거나 바꾸지 않는다.
 */

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectSummary = {
  /** 케이스 상세가 있는 프로젝트만 쓴다(/cases/<slug>) */
  slug?: string;
  title: string;
  /** 기간과 구분. 카드 맨 위 한 줄에 작은 글씨로 나란히 둔다. */
  period: string;
  kind: string;
  /** 설명 한 문장 */
  description: string;
  /** 목록 2줄. 소제목 없이 평문으로 보여 준다. */
  points: [string, string];
  tags: string[];
  /** 내부 케이스 링크 문구(slug가 있을 때만) */
  caseLabel?: string;
  /** 외부 링크. 공개 저장소가 없으면 비운다. */
  links: ProjectLink[];
};

/** 캠프 프로젝트 3개. 위에서부터 최신 순서. */
export const projects: ProjectSummary[] = [
  {
    slug: "travill-v2",
    title: "Travill 2차",
    period: "2026.12",
    kind: "캠프 2차 프로젝트",
    description:
      "총무 혼자 쓰던 1차 정산 도구를 일행이 링크 하나로 함께 보는 정산방으로 다시 설계해 배포했습니다.",
    points: [
      "백엔드 분리 조건과 범위를 정하고 Supabase SQL 실행과 Render, Vercel 배포 설정을 직접 했습니다. 코드는 AI 작업자가 썼습니다.",
      "배포 인식기로 생성 영수증 13장 92.3%, 사진 영수증 5장 100%를 쟀고, 배포 서버 첫 인식을 14.7초에서 5.8초로 줄였습니다.",
    ],
    tags: ["Next.js", "FastAPI", "Supabase", "Claude API"],
    caseLabel: "케이스 읽기",
    links: [
      { label: "배포 서비스", href: "https://travill.vercel.app" },
      { label: "GitHub", href: "https://github.com/KJM0424/travill" },
    ],
  },
  {
    slug: "travill-v1",
    title: "Travill 1차",
    period: "2026.11",
    kind: "캠프 1차 프로젝트",
    description:
      "3일 일정 안에 로그인과 DB를 빼고 영수증 인식부터 송금 계산까지 한 흐름만 끝까지 만든 정산 MVP입니다.",
    points: [
      "MVP 범위와 평가 방법을 정하고 Streamlit Cloud에 직접 배포했습니다. 코드와 평가 실행은 AI가 했습니다.",
      "영수증 13장 정답표로 지시문을 고쳐 핵심 3필드 정확도를 76.9%에서 92.3%로 올렸습니다.",
    ],
    tags: ["Python", "Streamlit", "Gemini API", "Ollama"],
    caseLabel: "케이스 읽기",
    links: [{ label: "GitHub", href: "https://github.com/KJM0424/travel-bill-wanted1" }],
  },
  {
    slug: "final",
    title: "최종 프로젝트",
    period: "준비 중",
    kind: "임시 주제(확정 전)",
    description: "출처를 확인하고 답하는 규정 상담 에이전트와 평가 게이트를 3주 동안 혼자 만들 계획입니다.",
    points: [
      "공개 규정 문서를 검색해 답하고, 답에 붙은 출처 ID를 코드로 검증할 계획입니다.",
      "평가셋 60문항으로 버전별 점수를 남기고, 점수가 떨어지는 변경은 평가 게이트로 막으려 합니다.",
    ],
    tags: ["LangGraph", "pgvector", "FastAPI", "Docker"],
    caseLabel: "기획 읽기",
    links: [],
  },
];
