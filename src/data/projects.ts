/**
 * 첫 화면 "프로젝트" 큰 카드 3개. 위에서부터 최신 순서로 보여 준다.
 * slug는 content/cases/<slug>.md 파일 이름과 같아야 한다.
 * 문장과 숫자는 케이스 원고(content/cases/*.md)와 오케스트레이터 지시문에 있는 것만 쓴다.
 * 태그와 외부 링크가 비어 있으면 케이스 머리말의 stack, links를 쓴다.
 */

import { screens, type Screen } from "./screens";

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectCardData = {
  slug: string;
  title: string;
  /** 구분과 기간(또는 상태). 두 줄로 나눠 보여 준다. */
  kind: string;
  period: string;
  /** 무엇인지 한 줄 */
  headline: string;
  description: string;
  /** 내 역할. 계획 단계 프로젝트는 비운다. */
  role?: string;
  /** 확인한 것. 평문 목록으로 보여 준다. 결과가 없으면 비운다. */
  checks?: string[];
  /** 없으면 케이스 머리말 stack을 쓴다. */
  tags?: string[];
  /** 내부 케이스 링크 문구 */
  caseLabel: string;
  /** 없으면 케이스 머리말 links를 쓴다. */
  links?: ProjectLink[];
  images: Screen[];
};

export const projects: ProjectCardData[] = [
  {
    slug: "travill-v2",
    title: "Travill 2차",
    kind: "캠프 2차 프로젝트",
    period: "2026.12",
    headline: "링크 하나로 함께 보는 여행 정산",
    description:
      "총무 혼자 쓰던 1차 정산 도구를 일행이 링크 하나로 함께 보는 정산방으로 다시 설계해 배포했습니다.",
    role: "백엔드 분리 조건과 범위를 정하고, Supabase SQL 실행과 Render, Vercel 배포 설정을 직접 했습니다. 배포 화면을 써 보며 문제를 찾았고, 코드는 AI 작업자가 썼습니다.",
    checks: [
      "배포 인식기로 생성 영수증 13장 92.3%, 사진 영수증 5장 100%",
      "배포 서버 첫 인식 14.7초에서 5.8초로 단축",
      "자동 테스트 백엔드 348건, 화면 73건",
    ],
    caseLabel: "케이스 읽기",
    links: [
      { label: "배포 서비스", href: "https://travill.vercel.app" },
      { label: "GitHub", href: "https://github.com/KJM0424/travill" },
    ],
    images: [screens.v2Settle, screens.v2NotReceipt],
  },
  {
    slug: "travill-v1",
    title: "Travill 1차",
    kind: "캠프 1차 프로젝트",
    period: "2026.11",
    headline: "여행 영수증 AI 정산 MVP",
    description:
      "3일 일정 안에 로그인과 DB를 빼고 영수증 인식부터 송금 계산까지 한 흐름만 끝까지 만든 정산 MVP입니다.",
    role: "MVP 범위, 인식기를 갈아 끼우는 구조, 카드번호를 읽지 않는 기준, 평가 방법을 정하고 Streamlit Cloud에 직접 배포했습니다. 코드와 평가 실행은 AI가 했습니다.",
    checks: ["영수증 13장 정답표로 지시문을 고쳐 핵심 3필드 76.9%에서 92.3%", "자동 테스트 404건"],
    caseLabel: "케이스 읽기",
    images: [screens.v1Start, screens.v1Trip],
  },
  {
    slug: "final",
    title: "최종 프로젝트",
    kind: "준비 중",
    period: "임시 주제(확정 전)",
    headline: "출처를 확인하고 답하는 규정 상담 에이전트와 평가 게이트",
    description:
      "공개 규정 문서를 검색해 답하고, 답에 붙은 출처 ID를 코드로 검증할 계획입니다. 평가셋 60문항으로 버전별 점수를 남기고, 점수가 떨어지는 변경은 평가 게이트로 막으려 합니다.",
    tags: ["LangGraph", "pgvector", "FastAPI", "Docker", "GitHub Actions"],
    caseLabel: "기획 읽기",
    links: [],
    images: [],
  },
];
