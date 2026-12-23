import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";
import type { Heading, Root } from "mdast";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

import { CASE_SECTIONS } from "./case-sections";

/*
 * 신뢰 경계(XSS)
 * - 이 로더는 레포 안 content/cases/*.md 정적 파일만 읽는다. 사용자 입력이나 외부 URL은 렌더링하지 않는다.
 * - 그래도 remark-html 기본 sanitize(true)를 끄지 않는다. 마크다운 안의 raw HTML·script는 제거된다.
 * - 이 HTML은 빌드 시점에 만들어져 케이스 페이지에서 dangerouslySetInnerHTML로만 쓰인다.
 *   외부 입력을 이 파이프라인에 넣으려면 먼저 이 경계를 다시 검토한다.
 */

const CASES_DIR = path.join(process.cwd(), "content", "cases");

export type CaseLink = {
  label: string;
  href: string;
};

export type CaseMeta = {
  slug: string;
  title: string;
  subtitle: string;
  period: string;
  status: string;
  stack: string[];
  summary: string;
  links: CaseLink[];
  /** 머리 아래 화면 이미지. public/ 기준 경로(/images/...)만 받는다. */
  cover: CaseCover[];
};

export type CaseCover = {
  src: string;
  alt: string;
};

export type CaseDoc = CaseMeta & {
  html: string;
};

function asString(value: unknown, fallback = ""): string {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  return fallback;
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => asString(item)).filter((item) => item.length > 0);
}

function asLinks(value: unknown): CaseLink[] {
  if (!Array.isArray(value)) return [];
  const links: CaseLink[] = [];
  for (const item of value) {
    if (item && typeof item === "object") {
      const label = asString((item as Record<string, unknown>).label);
      const href = asString((item as Record<string, unknown>).href);
      // http(s) 링크만 허용한다(javascript: 등 차단).
      if (label && /^https?:\/\//.test(href)) {
        links.push({ label, href });
      }
    }
  }
  return links;
}

/** 머리말 cover(경로 목록)와 coverAlt(같은 순서의 설명 목록)를 짝짓는다. /images/ 아래 경로만 허용한다. */
function asCovers(srcs: unknown, alts: unknown): CaseCover[] {
  const paths = asStringArray(srcs);
  const texts = asStringArray(alts);
  return paths
    .map((src, index) => ({ src, alt: texts[index] ?? "" }))
    .filter((item) => /^\/images\/[\w./-]+$/.test(item.src) && !item.src.includes(".."));
}

function toMeta(fileSlug: string, data: Record<string, unknown>): CaseMeta {
  return {
    slug: asString(data.slug, fileSlug) || fileSlug,
    title: asString(data.title, fileSlug),
    subtitle: asString(data.subtitle),
    period: asString(data.period),
    status: asString(data.status),
    stack: asStringArray(data.stack),
    summary: asString(data.summary),
    links: asLinks(data.links),
    cover: asCovers(data.cover, data.coverAlt),
  };
}

function headingText(node: Heading): string {
  return node.children
    .map((child) => ("value" in child ? String(child.value) : ""))
    .join("")
    .trim();
}

/**
 * remark 플러그인: 고정 6단계 h2에 목차용 id를 붙인다.
 * (최상위 노드만 본다. 6단계 헤딩은 최상위에 있다.)
 * sanitize가 id 앞에 "user-content-"를 붙이므로 목차 링크는 HEADING_ID_PREFIX를 쓴다.
 */
function remarkCaseSectionIds() {
  return (tree: Root) => {
    for (const node of tree.children) {
      if (node.type !== "heading" || node.depth !== 2) continue;
      const text = headingText(node);
      const section = CASE_SECTIONS.find((s) => text === s.label || text.endsWith(` ${s.label}`));
      if (section) {
        node.data = { ...node.data, hProperties: { id: section.id } };
      }
    }
  };
}

/**
 * 표를 가로 스크롤 div로 감싼다. sanitize가 class를 지우므로 sanitize 뒤에 문자열로 처리한다.
 * 넣는 문자열은 고정값이라 신뢰 경계를 바꾸지 않는다.
 */
function wrapTables(html: string): string {
  return html
    .replaceAll("<table>", '<div class="table-wrap"><table>')
    .replaceAll("</table>", "</table></div>");
}

async function markdownToHtml(markdown: string): Promise<string> {
  const file = await remark()
    .use(remarkGfm)
    .use(remarkCaseSectionIds)
    .use(remarkHtml) // sanitize 기본값(true) 유지
    .process(markdown);
  return wrapTables(String(file));
}

async function listCaseFiles(): Promise<string[]> {
  let entries: string[];
  try {
    entries = await fs.readdir(CASES_DIR);
  } catch {
    return [];
  }
  return entries
    .filter((name) => name.endsWith(".md") && !name.startsWith("_"))
    .sort();
}

export async function getAllCases(): Promise<CaseMeta[]> {
  const files = await listCaseFiles();
  const metas = await Promise.all(
    files.map(async (name) => {
      const raw = await fs.readFile(path.join(CASES_DIR, name), "utf8");
      const { data } = matter(raw);
      return toMeta(name.replace(/\.md$/, ""), data);
    }),
  );
  return metas;
}

export async function getCase(slug: string): Promise<CaseDoc | null> {
  const files = await listCaseFiles();
  for (const name of files) {
    const raw = await fs.readFile(path.join(CASES_DIR, name), "utf8");
    const { data, content } = matter(raw);
    const meta = toMeta(name.replace(/\.md$/, ""), data);
    if (meta.slug === slug) {
      return { ...meta, html: await markdownToHtml(content) };
    }
  }
  return null;
}
