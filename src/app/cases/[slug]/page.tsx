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

function OtherCases({ current, all }: { current: string; all: CaseMeta[] }) {
  // 첫 화면 카드 순서(Travill 1차 → 2차 → 최종)를 따른다.
  const rank = (slug: string) => {
    const index = projects.findIndex((p) => p.slug === slug);
    return index === -1 ? projects.length : index;
  };
  const others = all
    .filter((item) => item.slug !== current)
    .sort((a, b) => rank(a.slug) - rank(b.slug));
  return (
    <nav aria-label="케이스 이동" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
      <Link href="/#projects" className="text-muted no-underline hover:text-ink">
        <span aria-hidden="true">←</span> 첫 화면으로
      </Link>
      {others.map((item) => (
        <Link key={item.slug} href={`/cases/${item.slug}`} className="text-accent no-underline hover:underline">
          {item.title}
        </Link>
      ))}
    </nav>
  );
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const [doc, all] = await Promise.all([getCase(slug), getAllCases()]);
  if (!doc) notFound();

  return (
    <Container className="py-16 md:py-24">
      <OtherCases current={doc.slug} all={all} />

      <header className="mt-8 border-b border-border pb-8 md:mt-12 md:pb-12">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="type-h1">{doc.title}</h1>
          {doc.status ? (
            <span className="rounded border border-border px-2 text-sm font-medium text-muted">
              {doc.status}
            </span>
          ) : null}
        </div>
        {doc.subtitle ? <p className="type-h4 mt-3 text-muted">{doc.subtitle}</p> : null}
        {doc.summary ? <p className="metric mt-6 max-w-[var(--prose-max)]">{doc.summary}</p> : null}

        <dl className="mt-6 grid grid-cols-[4rem_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
          {doc.period ? (
            <>
              <dt className="text-muted">기간</dt>
              <dd>{doc.period}</dd>
            </>
          ) : null}
          {doc.stack.length > 0 ? (
            <>
              <dt className="text-muted">기술</dt>
              <dd className="min-w-0">
                <ul className="flex flex-wrap gap-2">
                  {doc.stack.map((item) => (
                    <li key={item} className="rounded border border-border bg-surface px-2 font-mono text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </>
          ) : null}
        </dl>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-8 md:mt-12 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
        {/* 고정 6단계 목차 */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-sm font-medium text-muted">이 케이스의 순서</p>
          <ol className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm lg:flex-col">
            {CASE_SECTIONS.map((section, index) => (
              <li key={section.id}>
                <a href={`#${HEADING_ID_PREFIX}${section.id}`} className="text-muted no-underline hover:text-accent">
                  <span className="mr-1 font-mono">{index + 1}.</span>
                  {section.label}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <article className="min-w-0">
          {/* 신뢰 경계: html은 레포 안 content/cases/*.md를 빌드 시점에 sanitize해서 만든 것이다(src/lib/cases.ts 참고). */}
          <div className="prose-case" dangerouslySetInnerHTML={{ __html: doc.html }} />

          {doc.links.length > 0 ? (
            <ul className="mt-8 flex flex-wrap gap-3 text-sm">
              {doc.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded border border-border px-3 py-2 text-accent no-underline transition-[border-color] duration-150 hover:border-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </article>
      </div>

      <div className="mt-16 border-t border-border pt-8 md:mt-24">
        <OtherCases current={doc.slug} all={all} />
      </div>
    </Container>
  );
}
