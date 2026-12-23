import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { ScreenFrame } from "@/components/ScreenFrame";
import { Tags } from "@/components/Tags";
import { projects } from "@/data/projects";
import { findScreen, type Screen } from "@/data/screens";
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

/** 자리표시자(대괄호)는 화면에 그대로 내보내지 않는다. */
function isPlaceholder(text: string): boolean {
  return text.trim().startsWith("[");
}

/** 머리말 cover 경로를 화면 목록(크기 포함)과 맞춘다. 목록에 없는 경로는 건너뛴다. */
function coverShots(doc: CaseMeta): Screen[] {
  const shots: Screen[] = [];
  for (const item of doc.cover) {
    const screen = findScreen(item.src);
    if (screen) shots.push({ ...screen, alt: item.alt || screen.alt });
  }
  return shots;
}

function OtherCases({ current, all }: { current: string; all: CaseMeta[] }) {
  // 첫 화면 프로젝트 순서(Travill 2차, 1차, 최종)를 따른다.
  const rank = (slug: string) => {
    const index = projects.findIndex((p) => p.slug === slug);
    return index === -1 ? projects.length : index;
  };
  const others = all
    .filter((item) => item.slug !== current)
    .sort((a, b) => rank(a.slug) - rank(b.slug));
  return (
    <nav aria-labelledby="other-cases-title">
      <h2 id="other-cases-title" className="type-h3">
        다른 케이스
      </h2>
      <ul className="mt-5 grid gap-4 md:grid-cols-2">
        {others.map((item) => {
          const card = projects.find((p) => p.slug === item.slug);
          return (
            <li key={item.slug} className="min-w-0">
              <Link href={`/cases/${item.slug}`} className="card block h-full p-5 no-underline md:p-6">
                <span className="nums block text-sm text-muted">{card?.kind ?? item.status}</span>
                <span className="card-title type-h3 mt-1 inline-block">{item.title}</span>
                <span className="mt-1 block">{card?.headline ?? item.subtitle}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-sm">
        <Link href="/#projects" className="link">
          첫 화면으로
        </Link>
      </p>
    </nav>
  );
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const [doc, all] = await Promise.all([getCase(slug), getAllCases()]);
  if (!doc) notFound();

  const period = doc.period && !isPlaceholder(doc.period) ? doc.period : "";
  const summary = doc.summary && !isPlaceholder(doc.summary) ? doc.summary : "";
  const shots = coverShots(doc);

  return (
    <Container className="pb-16 pt-8 md:pb-24 md:pt-10">
      <p className="text-sm">
        <Link href="/#projects" className="quiet-link">
          첫 화면으로
        </Link>
      </p>

      <header className="mt-8 md:mt-10">
        <div className="text-measure">
          {doc.status ? <p className="text-sm font-semibold text-accent">{doc.status}</p> : null}
          <h1 className={`type-h1 ${doc.status ? "mt-2" : ""}`}>{doc.title}</h1>
          {doc.subtitle ? <p className="type-lead mt-2 text-muted">{doc.subtitle}</p> : null}
          {summary ? <p className="type-lead nums mt-6">{summary}</p> : null}
        </div>

        {period || doc.stack.length > 0 ? (
          <dl className="mt-8 grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-x-4 gap-y-3 text-sm">
            {period ? (
              <>
                <dt className="text-muted">기간</dt>
                <dd className="nums">{period}</dd>
              </>
            ) : null}
            {doc.stack.length > 0 ? (
              <>
                <dt className="text-muted">기술</dt>
                <dd className="min-w-0">
                  <Tags items={doc.stack} />
                </dd>
              </>
            ) : null}
          </dl>
        ) : null}

        {shots.length > 0 ? (
          <ScreenFrame shots={shots} priority shotWidth={240} className="mt-10 py-8 md:py-12" />
        ) : null}
      </header>

      <div className="mt-12 border-t border-border pt-10 md:mt-16 md:pt-12 lg:grid lg:grid-cols-[10rem_minmax(0,var(--prose-max))] lg:gap-16">
        {/* 고정 6단계 목차: 1024px 이상에서는 본문 왼쪽에 붙어 따라오고, 그보다 좁으면 본문 위 한 줄로 놓인다. */}
        <aside className="mb-8 lg:mb-0">
          <nav aria-label="이 케이스의 순서" className="text-sm lg:sticky lg:top-[calc(var(--header-h)+24px)]">
            <p className="text-muted">이 케이스의 순서</p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 lg:flex-col">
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
          {/* 신뢰 경계: html은 레포 안 content/cases/*.md를 빌드 시점에 sanitize해서 만든 것이다(src/lib/cases.ts 참고). */}
          <div className="prose-case" dangerouslySetInnerHTML={{ __html: doc.html }} />

          {doc.links.length > 0 ? (
            <ul className="mt-10 flex flex-wrap gap-2">
              {doc.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </article>
      </div>

      <div className="mt-16 border-t border-border pt-10 md:mt-24 md:pt-12">
        <OtherCases current={doc.slug} all={all} />
      </div>
    </Container>
  );
}
