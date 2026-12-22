/**
 * 첫 화면·소개·연락에 쓰는 프로필 데이터.
 *
 * 규칙: 확인된 사실만 적는다. 사용자가 아직 정하지 않은 항목은
 * 대괄호 자리표시자로 둔다. 전화번호·집 주소·추측한 이메일은 넣지 않는다.
 *
 * TODO: brand.md 확정 후 tagline, strengths, about.* 교체
 * TODO: 사용자 확인 후 email 교체
 */

export type Profile = {
  name: string;
  role: string;
  tagline: string;
  strengths: [string, string, string];
  email: string;
  github: string;
  about: {
    intro: string;
    tools: string;
    aiUsage: string;
  };
};

export const profile: Profile = {
  name: "김재민",
  role: "AI 엔지니어 · 백엔드 개발자",
  tagline: "[brand.md 확정 후 입력]",
  strengths: [
    "[역량 1 — brand.md 확정 후 입력]",
    "[역량 2 — brand.md 확정 후 입력]",
    "[역량 3 — brand.md 확정 후 입력]",
  ],
  email: "[이메일 확인 필요]",
  github: "https://github.com/KJM0424",
  about: {
    intro: "[brand.md 확정 후 입력]",
    tools: "[brand.md 확정 후 입력]",
    aiUsage: "[brand.md 확정 후 입력]",
  },
};

/** 대괄호 자리표시자인지 확인한다. 자리표시자면 링크(mailto 등)를 만들지 않는다. */
export function isPlaceholder(value: string): boolean {
  return value.trim().startsWith("[");
}
