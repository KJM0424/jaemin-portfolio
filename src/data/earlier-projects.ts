/**
 * 첫 화면 "이전 프로젝트" 카드 4개(캠프 이전 팀 프로젝트). 상세 페이지는 없다.
 * 근거: 문장은 본인 최신 이력서와 docs/역량매트릭스_김재민.md 3장 `[보조: 캠프 이전]` 문단,
 * 팀 규모는 역량매트릭스와 본인 GitHub 프로필 소개.
 * 문장과 숫자는 오케스트레이터 지시문 그대로다. 더하거나 바꾸지 않는다.
 */

import type { ProjectSummary } from "./projects";

export const earlierProjects: ProjectSummary[] = [
  {
    title: "CrewVoice",
    period: "2025.11 ~ 2025.12",
    kind: "6인 팀, AI 분석 서버 담당",
    description:
      "승무원 기내방송 녹음을 AI가 분석해 발음과 억양, 멈춤 등 6개 지표로 채점하고 피드백을 주는 서비스입니다.",
    points: [
      "수십 초 걸리는 음성 분석을 FastAPI BackgroundTasks와 콜백으로 분리하고 분석 서버를 AWS EC2에 배포했습니다. 모범 방송 녹음 32건에서 분석 중앙값 39.9초에 콜백 32건을 모두 받았습니다.",
      "시연 45회 모두 감점이 없는 것을 채점 쪽 문제로 보고 원본 데이터를 확인해, 쉬는 시간이 10배 길게 계산되는 오류를 찾았습니다.",
    ],
    tags: ["FastAPI", "Spring Boot", "PostgreSQL", "AWS EC2"],
    links: [
      { label: "FastAPI 분석 서버", href: "https://github.com/Gongjoong-Jebi-Club/CrewVoice-BE-FastApi" },
      { label: "Spring 서버", href: "https://github.com/Gongjoong-Jebi-Club/CrewVoice-BE-SpringBoot" },
    ],
  },
  {
    title: "AI 스타트업 투자 평가 에이전트",
    period: "2025.10",
    kind: "5인 팀, 시장성 평가 에이전트 담당",
    description:
      "IR 자료 PDF를 넣으면 기술과 시장성, 경쟁사를 에이전트가 항목별로 분석해 투자 판단 보고서를 만드는 서비스입니다.",
    points: [
      "IR 문서를 1,000자 단위 200자 겹침으로 나눠 OpenAI 임베딩과 FAISS로 질문마다 상위 5개 청크를 검색하는 RAG를 구성했습니다.",
      "검색된 내용이 질문과 무관하면 질문을 최대 2회 고쳐 다시 검색하고, 그래도 없으면 웹 검색으로 넘어가는 LangGraph 조건부 분기를 만들었습니다.",
    ],
    tags: ["LangGraph", "FAISS", "OpenAI API", "Tavily"],
    // 저장소가 공개가 아니라 링크를 두지 않는다.
    links: [],
  },
  {
    title: "RegTech Assistant",
    period: "2025.10",
    kind: "3인 팀, 검색과 분류, 리스크 평가 담당",
    description:
      "사업 정보를 입력하면 적용될 수 있는 규제를 출처와 함께 찾아 체크리스트와 실행계획 보고서로 정리해 주는 에이전트입니다.",
    points: [
      "검색 결과마다 출처 ID를 붙이고 모델은 이 ID로만 근거를 고르게 해, 12회 실행에서 나온 규제 51건을 모두 실제 검색 결과와 연결했습니다.",
      "보고서 노드가 두 번 실행되던 문제를 LangGraph 합류 엣지로 고치고, 수정 전후 6회씩 실행해 2회에서 1회로 줄어든 것을 확인했습니다.",
    ],
    tags: ["LangGraph", "OpenAI API", "Tavily", "pytest"],
    links: [{ label: "GitHub", href: "https://github.com/KJM0424/regtech-agent" }],
  },
  {
    title: "GCN-LSTM 로그 이상 탐지",
    period: "2024.09 ~ 2024.12",
    kind: "3인 졸업프로젝트, 설계와 실험, 평가 공동",
    description:
      "HDFS 로그의 이벤트 순서와 연결 관계를 학습해 이상이 생긴 로그 블록을 가려내는 지도학습 분류 모델입니다.",
    points: [
      "무작위로 나누면 테스트 블록의 97.9%가 학습셋과 겹쳐서, 학습에 없던 이벤트 순서로만 평가해 시드 3개 평균 F1 0.981을 확인했습니다.",
      "같은 테스트셋에서 로지스틱 회귀가 F1 0.982, 순서만 본 LSTM이 0.996이어서 그래프 임베딩의 추가 이득이 없다는 결과를 저장소에 공개했습니다.",
    ],
    tags: ["PyTorch", "PyTorch Geometric"],
    links: [{ label: "GitHub", href: "https://github.com/KJM0424/gcn-lstm-log-anomaly-detection" }],
  },
];
