/**
 * 첫 화면 "이전 프로젝트" 카드 3개(캠프 이전 팀 프로젝트). 상세 페이지는 없다.
 * 근거: docs/역량매트릭스_김재민.md 3장 `[보조: 캠프 이전]` 문단과 본인 GitHub 프로필 소개.
 * 문장과 숫자는 오케스트레이터 지시문 그대로다. 더하거나 바꾸지 않는다.
 */

export type EarlierNote = {
  /** 카드 안 소제목: 맡은 일, 확인한 것, 팀원이 한 일, 남은 일 */
  label: string;
  text: string;
};

export type EarlierProject = {
  name: string;
  period: string;
  kind: string;
  what: string;
  notes: EarlierNote[];
  tags: string[];
  links: { label: string; href: string }[];
};

export const earlierProjects: EarlierProject[] = [
  {
    name: "CrewVoice",
    period: "2025.11 ~ 2025.12",
    kind: "6인 팀, SK AX SKALA 최종 프로젝트",
    what: "승무원 기내방송 음성을 6개 지표로 채점하고 GPT 피드백을 주는 AI 평가 서비스",
    notes: [
      {
        label: "맡은 일",
        text: "FastAPI AI 분석 서버의 API와 비동기 분석 흐름, 서버 배포(nginx, TLS, systemd)를 맡았고 Spring 평가 API 5개를 썼습니다.",
      },
      {
        label: "확인한 것",
        text: "모범 방송 녹음 32건을 로컬에서 재서 분석 중앙값 39.9초에 콜백 32건을 모두 받았습니다. 시연 45회에서 끊어 읽기 감점이 한 번도 없는 것을 채점 쪽 문제로 보고 원본 데이터를 확인해, 쉬는 시간이 10배 길게 계산되던 시간 단위 환산 오류를 찾았습니다.",
      },
      {
        label: "팀원이 한 일",
        text: "CI/CD 파이프라인과 Redis는 팀원 작업입니다.",
      },
    ],
    tags: ["FastAPI", "Spring Boot", "PostgreSQL", "AWS EC2", "nginx"],
    links: [
      { label: "FastAPI 분석 서버", href: "https://github.com/Gongjoong-Jebi-Club/CrewVoice-BE-FastApi" },
      { label: "Spring 서버", href: "https://github.com/Gongjoong-Jebi-Club/CrewVoice-BE-SpringBoot" },
    ],
  },
  {
    name: "RegTech Agent",
    period: "2025.10",
    kind: "3인 팀 미니프로젝트",
    what: "사업 정보를 넣으면 적용 규제, 체크리스트, 리스크 보고서를 출처와 함께 만들어 메일로 보내는 LangGraph 9노드 에이전트",
    notes: [
      {
        label: "맡은 일",
        text: "검색(Tavily), 분류, 리스크 평가 단계를 맡았습니다.",
      },
      {
        label: "확인한 것",
        text: "검색 결과마다 출처 ID를 붙이고 모델은 이 ID로만 근거를 고르게 해, 12회 실행에서 나온 규제 51건을 모두 실제 검색 결과의 출처 ID와 연결했습니다. 보고서 노드가 두 번 실행되던 문제는 두 선행 노드를 합류 엣지 하나로 묶어 고쳤고, 수정 전후 6회씩 실행해 2회에서 1회로 줄어든 것을 확인했습니다.",
      },
      {
        label: "남은 일",
        text: "법령 PDF 검색은 실험만 했고 답변 품질 채점은 없습니다. 이 빈칸이 최종 프로젝트의 출발점입니다.",
      },
    ],
    tags: ["LangGraph", "OpenAI API", "Tavily", "pytest"],
    links: [{ label: "GitHub", href: "https://github.com/KJM0424/regtech-agent" }],
  },
  {
    name: "GCN-LSTM 로그 이상탐지",
    period: "2024.09 ~ 2024.12",
    kind: "3인 졸업프로젝트",
    what: "HDFS 로그 블록을 그래프로 바꿔 GCN과 LSTM을 결합한 2단계 이상탐지 모델",
    notes: [
      {
        label: "맡은 일",
        text: "모델 설계, 실험, 평가를 세 명이 함께 했습니다.",
      },
      {
        label: "확인한 것",
        text: "무작위로 나누면 테스트 블록의 97.9%가 학습셋과 겹쳐서, 학습에 없던 이벤트 순서로만 다시 평가해 시드 3개 평균 F1 0.981을 확인했습니다. 같은 테스트셋에서 로지스틱 회귀가 F1 0.982, 순서만 본 LSTM이 0.996이어서 이 데이터에서는 그래프 임베딩의 추가 이득이 없다는 결과를 저장소에 공개했습니다.",
      },
    ],
    tags: ["PyTorch", "PyTorch Geometric"],
    links: [{ label: "GitHub", href: "https://github.com/KJM0424/gcn-lstm-log-anomaly-detection" }],
  },
];
