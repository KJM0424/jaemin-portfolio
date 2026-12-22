import Link from "next/link";

import type { ProjectCard as ProjectCardData } from "@/data/projects";

export function ProjectCard({ project }: { project: ProjectCardData }) {
  return (
    <Link
      href={`/cases/${project.slug}`}
      className="card flex h-full flex-col justify-between gap-6 bg-surface p-5 no-underline md:p-6"
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="type-h3">{project.title}</h3>
          {project.badge ? (
            <span className="rounded border border-border px-2 text-sm font-medium text-muted">
              {project.badge}
            </span>
          ) : null}
        </div>
        <p className="text-sm text-muted">{project.subtitle}</p>
        {project.summary ? <p>{project.summary}</p> : null}
        {project.metrics && project.metrics.length > 0 ? (
          <dl className="mt-2 flex flex-col gap-3 border-t border-border pt-4">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-sm text-muted">{metric.label}</dt>
                <dd className="type-h3 metric text-accent">{metric.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
      <span className="text-sm font-medium text-accent">
        케이스 보기 <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}
