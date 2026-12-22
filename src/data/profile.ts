/**
 * 첫 화면·소개·연락에 쓰는 프로필 데이터.
 *
 * 기준: brand.md (확정 A안, 대표 역량 3개, 이력서 자기소개 결의 첫 화면 소개).
 * 확인된 사실만 적는다. 전화번호·집 주소는 넣지 않는다.
 */

export type Strength = {
  title: string;
  detail: string;
};

export type AboutItem = {
  label: string;
  text: string;
};

export type Profile = {
  name: string;
  role: string;
  /** 한 줄 소개(brand.md 2장 A안). 첫 화면에는 쓰지 않고 metadata.description에만 쓴다. */
  tagline: string;
  /** 첫 화면 소개 2문단 */
  intro: [string, string];
  strengths: [Strength, Strength, Strength];
  email: string;
  github: string;
  about: AboutItem[];
};

export const profile: Profile = {
  name: "김재민",
  role: "AI 엔지니어, 백엔드 개발자",
  tagline: "AI가 낸 결과를 정답표로 재서 확인하고, 고친 뒤 다시 재서 서비스로 배포하는 개발자",
  intro: [
    "AI가 코드를 빠르게 써 주는 지금, 개발자의 일은 무엇을 만들고 어떻게 확인할지 정하는 데 있다고 생각합니다. 결과가 그럴듯해 보여도 직접 테스트하고 다시 측정해 근거를 확인한 뒤에야 일을 끝냅니다.",
    "겉으로 잘 돌아가는 AI 기능에서 틀린 곳을 찾아내는 일은 자신 있습니다. 아래는 여행 정산 서비스 Travill을 직접 설계하고 배포 서버와 실제 기기에서 검증하며 고친 기록입니다.",
  ],
  strengths: [
    {
      title: "AI 결과 평가",
      detail:
        "영수증 13장 정답표로 지시문 버전을 비교해 핵심 3필드를 76.9%에서 92.3%로 올렸고, 2차에서는 배포 인식기로 같은 13장과 사진 5장을 다시 측정했습니다.",
    },
    {
      title: "백엔드와 실배포 확인",
      detail:
        "화면과 DB 사이에 FastAPI 서버를 두고 행 단위 접근 제어(RLS)와 해시 토큰을 적용했으며, 배포 서버에서 첫 인식 지연을 14.7초에서 5.8초로 줄였습니다.",
    },
    {
      title: "검증 중심 개발",
      detail:
        "설계와 테스트 기준을 먼저 정하고, 자동 테스트를 통과한 뒤에도 실제 브라우저 CORS와 아이폰 송금 화면에서 직접 눌러 확인해 오류를 고쳤습니다.",
    },
  ],
  email: "jaemin886@gmail.com",
  github: "https://github.com/KJM0424",
  about: [
    {
      label: "주력",
      text: "Python, FastAPI, Pydantic, pytest, LangGraph, LangChain, Supabase(Postgres), Docker, AWS EC2, nginx",
    },
    {
      label: "함께 씀",
      text: "Next.js, TypeScript, Tailwind CSS, Streamlit, Java, Spring Boot, PostgreSQL, PyTorch",
    },
    {
      label: "작업 방식",
      text: "설계 문서와 검증 기준을 먼저 정한 뒤 구현을 나누고, 결과는 정답표 측정과 실제 화면 확인으로 대조합니다. 코드를 빠르게 만드는 것보다 틀린 곳을 찾아 고친 근거를 남기는 데 시간을 씁니다.",
    },
  ],
};

/** 화면에 보일 GitHub 주소(https:// 제외). */
export const githubLabel = profile.github.replace(/^https:\/\//, "");
