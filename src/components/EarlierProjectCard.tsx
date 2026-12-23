import type { EarlierProject } from "@/data/earlier-projects";

import { Tags } from "./Tags";

/** 이전 프로젝트 글 카드(그림 없음, 상세 페이지 없음). 맡은 일과 팀원이 한 일을 나눠 적는다. */
export function EarlierProjectCard({ project }: { project: EarlierProject }) {
  const titleId = `earlier-${project.name.replace(/\s+/g, "-")}`;
  return (
    <article aria-labelledby={titleId} className="card flex h-full flex-col p-6">
      <p className="nums text-sm text-muted">{project.period}</p>
      <h3 id={titleId} className="type-h3 mt-1">
        {project.name}
      </h3>
      <p className="mt-1 text-sm text-muted">{project.kind}</p>
      <p className="mt-4 font-semibold">{project.what}</p>
      <dl className="mt-5 space-y-4">
        {project.notes.map((note) => (
          <div key={note.label}>
            <dt className="text-sm font-semibold">{note.label}</dt>
            <dd className="nums mt-1">{note.text}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto pt-6">
        <Tags items={project.tags} />
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
          {project.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
