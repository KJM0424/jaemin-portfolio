import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { projects } from "@/data/projects";
import { CASE_SECTIONS, HEADING_ID_PREFIX } from "@/lib/case-sections";
import { getAllCases, getCase, type CaseMeta } from "@/lib/cases";

type Props = {
  params: Promise<{ slug: string }>;
};

// content/cases에 없는 slug는 빌드에 포함하지 않고 404로 보낸다.
export const dynamicParams = false;

export async function generateStaticParams() {
  const cases = await getAllCases();
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getCase(slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.summary || doc.subtitle,
  };
}

/** 원고 머리말의 가운뎃점 구분(" · ")을 화면에서는 쉼표로 풀어 쓴다. 원고 파일은 고치지 않는다. */
function plain(text: string): string {
  return text.replaceAll(" · ", ", ");
}

/** 자리표시자(대괄호)는 화면에 그대로 내보내지 않는다. */
function isPlaceholder(text: string): boolean {
  return text.trim().startsWith("[");
}

function OtherCases({ current, all }: { current: string; all: CaseMeta[] }) {
  // 첫 화면 프로젝트 목록 순서(Travill 2차, 1차, 최종)를 따른다.
  const rank = (slug: string) => {
    const index = projects.findIndex((p) => p.slug === slug);
    return index === -1 ? projects.length : index;
  };
  const others = all
    .filter((item) => item.slug !== current)
    .sort((a, b) => rank(a.slug) - rank(b.slug));
  return (
    <nav aria-label="다른 케이스" className="text-sm">
      <p className="text-muted">다른 케이스</p>
      <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
        {others.map((item) => (
          <li key={item.slug}>
            <Link href={`/cases/${item.slug}`} className="link">
              {item.title}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/#projects" className="link">
            첫 화면
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const [doc, all] = await Promise.all([getCase(slug), getAllCases()]);
  if (!doc) notFound();

  const period = doc.period && !isPlaceholder(doc.period) ? doc.period : "";
  const summary = doc.summary && !isPlaceholder(doc.summary) ? doc.summary : "";

  return (
    <Container className="pb-16 pt-8 md:pb-24 md:pt-10">
      <p className="text-sm">
        <Link href="/#projects" className="quiet-link">
          첫 화면으로
        </Link>
      </p>

      <div className="relative mt-10 md:mt-12">
        {/* 고정 6단계 목차: 1280px 이상에서는 본문 왼쪽 여백에 붙고, 그보다 좁으면 본문 위 한 줄로 놓인다. */}
        <aside className="mb-8 xl:absolute xl:inset-y-0 xl:right-full xl:mb-0 xl:mr-12 xl:w-36">
          <nav aria-label="이 케이스의 순서" className="text-sm xl:sticky xl:top-8">
            <p className="text-muted">이 케이스의 순서</p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 xl:flex-col">
              {CASE_SECTIONS.map((section) => (
                <li key={section.id}>
                  <a href={`#${HEADING_ID_PREFIX}${section.id}`} className="quiet-link">
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <article className="min-w-0">
          <header className="max-w-[var(--prose-max)] border-b border-border pb-8">
            <h1 className="type-h1">{doc.title}</h1>
            {doc.subtitle ? <p className="mt-1 text-muted">{plain(doc.subtitle)}</p> : null}
            {doc.status ? <p className="mt-3 text-sm font-semibold">{doc.status}</p> : null}
            {summary ? <p className="nums mt-6">{summary}</p> : null}

            {period || doc.stack.length > 0 ? (
              <dl className="mt-6 grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 gap-y-1 text-sm">
                {period ? (
                  <>
                    <dt className="text-muted">기간</dt>
                    <dd className="nums">{period}</dd>
                  </>
                ) : null}
                {doc.stack.length > 0 ? (
                  <>
                    <dt className="text-muted">기술</dt>
                    <dd className="min-w-0">{doc.stack.join(", ")}</dd>
                  </>
                ) : null}
              </dl>
            ) : null}
          </header>

          {/* 신뢰 경계: html은 레포 안 content/cases/*.md를 빌드 시점에 sanitize해서 만든 것이다(src/lib/cases.ts 참고). */}
          <div className="prose-case mt-10" dangerouslySetInnerHTML={{ __html: doc.html }} />

          {doc.links.length > 0 ? (
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-1">
              {doc.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </article>
      </div>

      <div className="mt-16 border-t border-border pt-8 md:mt-20">
        <OtherCases current={doc.slug} all={all} />
      </div>
    </Container>
  );
}
