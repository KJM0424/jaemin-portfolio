import Link from "next/link";

import type { ProjectCard as ProjectCardData } from "@/data/projects";

export function ProjectCard({ project }: { project: ProjectCardData }) {
  return (
    <Link
      href={`/cases/${project.slug}`}
      className="group flex h-full flex-col justify-between gap-6 rounded-lg border border-border bg-surface p-6 no-underline transition-colors hover:border-accent"
    >
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-bold">{project.title}</h3>
          {project.badge ? (
            <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted">
              {project.badge}
            </span>
          ) : null}
        </div>
        <p className="text-sm text-muted">{project.subtitle}</p>
      </div>
      <span className="text-sm text-accent">
        케이스 보기 <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}
