/**
 * 케이스 상세 고정 6단계. 순서를 바꾸지 않는다.
 * content/cases/*.md 의 "## <label>" 헤딩과 이름이 같아야 목차 링크가 연결된다.
 */
export const CASE_SECTIONS = [
  { id: "problem", label: "문제" },
  { id: "role", label: "내 역할·판단" },
  { id: "process", label: "과정" },
  { id: "result", label: "결과" },
  { id: "learned", label: "배운 점" },
  { id: "links", label: "링크" },
] as const;

/**
 * remark-html 기본 sanitize가 id 앞에 붙이는 접두사(DOM clobbering 방지).
 * 목차 링크는 이 접두사를 포함한 id로 이동한다.
 */
export const HEADING_ID_PREFIX = "user-content-";
