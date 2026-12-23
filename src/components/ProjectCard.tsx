import Link from "next/link";

import type { ProjectCardData, ProjectLink } from "@/data/projects";

import { ScreenFrame } from "./ScreenFrame";
import { Tags } from "./Tags";

type Props = {
  project: ProjectCardData;
  /** 케이스 머리말에서 가져온 태그와 외부 링크(카드 데이터에 없을 때 쓴다) */
  fallbackTags: string[];
  fallbackLinks: ProjectLink[];
  /** true면 데스크톱에서 이미지를 왼쪽에 둔다 */
  imageFirst?: boolean;
};

/**
 * 첫 화면 프로젝트 큰 카드. 데스크톱은 글과 화면 이미지 2단, 모바일은 이미지가 위.
 * 이미지가 없는 카드(최종 프로젝트)는 글과 태그, 링크만 2단으로 놓는다.
 */
export function ProjectCard({ project, fallbackTags, fallbackLinks, imageFirst = false }: Props) {
  const href = `/cases/${project.slug}`;
  const tags = project.tags ?? fallbackTags;
  const links = project.links ?? fallbackLinks;
  const hasImages = project.images.length > 0;
  const titleId = `project-${project.slug}`;

  const actions = (
    <div className="flex flex-wrap gap-2">
      <Link href={href} className="btn btn-primary">
        {project.caseLabel}
      </Link>
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          {link.label}
        </a>
      ))}
    </div>
  );

  const heading = (
    <>
      <p className="nums flex flex-wrap gap-x-3 text-sm text-muted">
        <span>{project.kind}</span>
        <span>{project.period}</span>
      </p>
      <h3 id={titleId} className="type-h3 mt-2">
        <Link href={href} className="card-title">
          {project.title}
        </Link>
      </h3>
      <p className="type-lead mt-1 font-semibold">{project.headline}</p>
      <p className="mt-3">{project.description}</p>
    </>
  );

  if (!hasImages) {
    return (
      <article aria-labelledby={titleId} className="card p-6 md:p-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
          <div className="min-w-0">{heading}</div>
          <div className="flex min-w-0 flex-col justify-between gap-6">
            <Tags items={tags} />
            {actions}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article aria-labelledby={titleId} className="card p-4 md:p-6">
      <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
        <ScreenFrame
          shots={project.images}
          shotWidth={210}
          className={`min-w-0 py-8 md:py-10 ${imageFirst ? "" : "lg:order-last"}`}
        />
        <div className="min-w-0 px-2 pb-2 md:px-2 lg:py-4">
          {heading}
          {project.role ? (
            <div className="mt-6">
              <h4 className="text-sm font-semibold">내 역할</h4>
              <p className="mt-1">{project.role}</p>
            </div>
          ) : null}
          {project.checks && project.checks.length > 0 ? (
            <div className="mt-5">
              <h4 className="text-sm font-semibold">확인한 것</h4>
              <ul className="nums mt-1 list-disc space-y-1 pl-5">
                {project.checks.map((check) => (
                  <li key={check}>{check}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <Tags items={tags} className="mt-6" />
          <div className="mt-6">{actions}</div>
        </div>
      </div>
    </article>
  );
}
