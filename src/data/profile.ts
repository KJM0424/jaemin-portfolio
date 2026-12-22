/**
 * 첫 화면·소개·연락에 쓰는 프로필 데이터.
 *
 * 기준: brand.md (확정, 한 줄 소개 A안 · 대표 역량 3개).
 * 확인된 사실만 적는다. 전화번호·집 주소는 넣지 않는다.
 */

export type Strength = {
  title: string;
  detail: string;
};

export type ToolGroup = {
  /** "주력" 또는 "함께 쓴 도구" */
  label: string;
  items: { tools: string; evidence: string }[];
};

export type AiStep = {
  step: string;
  action: string;
  evidence: string;
};

export type Profile = {
  name: string;
  role: string;
  tagline: string;
  strengths: [Strength, Strength, Strength];
  email: string;
  github: string;
  about: {
    intro: string;
    tools: ToolGroup[];
    aiUsage: AiStep[];
  };
};

export const profile: Profile = {
  name: "김재민",
  role: "AI 엔지니어 · 백엔드 개발자",
  tagline: "AI가 낸 결과를 정답표로 재서 확인하고, 고친 뒤 다시 재서 서비스로 배포하는 개발자",
  strengths: [
    {
      title: "AI 결과 평가(Evaluation)",
      detail:
        "영수증 13장 정답표로 v1·v2를 비교해 76.9%에서 92.3%로 올렸고, 2차 배포 인식기로 13장과 사진 5장을 다시 쟀습니다.",
    },
    {
      title: "백엔드 API 설계와 배포 서버 확인",
      detail:
        "FastAPI·Supabase RLS·#k= 토큰 해시 구조를 분리했고, 배포 서버에서 첫 인식 지연을 14.7초에서 5.8초로 줄였습니다.",
    },
    {
      title: "AI 작업 나누기와 검증 루프",
      detail:
        "5개 트랙으로 나눠 맡기고, AI 실수(1차 12건·2차 18건)와 CORS preflight 오류를 실제 환경에서 찾아 고쳤습니다.",
    },
  ],
  email: "jaemin886@gmail.com",
  github: "https://github.com/KJM0424",
  about: {
    intro:
      "AI가 낸 결과는 정답과 맞춰 재 본 뒤에 믿습니다. 여행 정산 서비스 Travill에서 영수증 13장의 정답표를 두고 인식 프롬프트를 고쳐 핵심 3필드 정확도를 76.9%에서 92.3%로 올렸고, 2차에서는 FastAPI 서버와 Supabase DB로 옮겨 배포한 인식기로 다시 쟀습니다. 일은 AI 작업자에게 나눠 맡기고, 합친 결과는 실제 화면과 폰에서 눌러 보며 확인합니다.",
    tools: [
      {
        label: "주력",
        items: [
          { tools: "Python, FastAPI, Pydantic, pytest", evidence: "Travill 2차 백엔드, CrewVoice 분석 서버" },
          {
            tools: "LLM API(Claude, OpenAI), LangGraph, LangChain",
            evidence: "Travill 영수증 인식, RegTech·스타트업 평가 에이전트",
          },
          { tools: "Supabase(Postgres), Docker, AWS EC2, nginx", evidence: "Travill 2차 DB, CrewVoice 배포" },
        ],
      },
      {
        label: "함께 쓴 도구",
        items: [
          {
            tools: "Next.js, TypeScript, Tailwind, Streamlit",
            evidence: "Travill 화면(2차 화면 코드는 AI 작업자 작성)",
          },
          {
            tools: "Java, Spring Boot, PostgreSQL, GitHub Actions",
            evidence: "CrewVoice 팀 프로젝트(파이프라인은 팀원 작성)",
          },
          { tools: "PyTorch, PyTorch Geometric", evidence: "GCN-LSTM 졸업프로젝트" },
        ],
      },
    ],
    aiUsage: [
      {
        step: "설계",
        action: "무엇을 만들지와 API 계약을 설계 문서로 먼저 정한다",
        evidence: "2차 docs/design.md, docs/design-accounts.md",
      },
      {
        step: "병렬 위임",
        action: "작업을 트랙으로 나눠 AI 작업자에게 맡긴다",
        evidence: "2차 API·인식·화면·문서·검토 작업자",
      },
      {
        step: "측정·대조 검증",
        action: "결과를 정답표, 배포 서버 측정, 실제 화면 사용으로 대조한다",
        evidence: "영수증 13장 평가, 첫 인식 14.7초 측정, 처음 보는 사람 검토 24건",
      },
      {
        step: "수정 루프",
        action: "틀린 점을 기록하고 고친 뒤 같은 기준으로 다시 잰다",
        evidence: "docs/ai-log.md AI가 틀린 점 1차 12건, 2차 18건",
      },
    ],
  },
};

/** 대괄호 자리표시자인지 확인한다. 자리표시자면 링크(mailto 등)를 만들지 않는다. */
export function isPlaceholder(value: string): boolean {
  return value.trim().startsWith("[");
}
