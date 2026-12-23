import Link from "next/link";

import type { ProjectSummary } from "@/data/projects";

import { Tags } from "./Tags";

/**
 * 프로젝트 글 카드. 캠프 프로젝트와 이전 프로젝트가 같은 모양을 쓴다(이미지 없음).
 * 위에서부터 기간과 구분, 제목, 설명 한 문장, 목록 2줄, 태그, 링크.
 * 케이스 상세가 있는 카드만 제목이 링크이고, 마우스를 올리면 제목에 밑줄이 생긴다.
 */
export function ProjectCard({ project }: { project: ProjectSummary }) {
  const href = project.slug ? `/cases/${project.slug}` : null;
  const titleId = `project-${project.slug ?? project.title.replace(/\s+/g, "-")}`;
  const hasLinks = Boolean(href) || project.links.length > 0;

  return (
    <article aria-labelledby={titleId} className="card flex h-full flex-col p-4 leading-[1.6] md:p-6">
      <p className="nums flex flex-wrap gap-x-3 text-sm text-muted">
        <span>{project.period}</span>
        <span>{project.kind}</span>
      </p>
      <h3 id={titleId} className="type-h3 mt-2">
        {href ? (
          <Link href={href} className="card-title">
            {project.title}
          </Link>
        ) : (
          project.title
        )}
      </h3>
      <p className="mt-1 font-semibold">{project.description}</p>
      <ul className="nums mt-2 list-disc space-y-1 pl-5">
        {project.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-5 gap-y-3 pt-4">
        <Tags items={project.tags} />
        {hasLinks ? (
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {href && project.caseLabel ? (
              <li>
                <Link href={href} className="link font-semibold">
                  {project.caseLabel}
                </Link>
              </li>
            ) : null}
            {project.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
