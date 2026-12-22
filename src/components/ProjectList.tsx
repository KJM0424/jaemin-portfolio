import Link from "next/link";

import type { ProjectRow } from "@/data/projects";

/**
 * 프로젝트 행 목록. 데스크톱은 왼쪽 고정 폭 메타 칸 + 오른쪽 제목·설명·수치,
 * 모바일은 메타를 제목 위 한 줄로 올린다. 행 사이는 얇은 가로선만 둔다.
 */
export function ProjectList({ items }: { items: ProjectRow[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li
          key={item.slug}
          className="grid grid-cols-1 gap-y-1 border-t border-border py-5 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[10rem_minmax(0,1fr)] md:items-baseline md:gap-x-6"
        >
          <p className="nums text-sm text-muted">{item.meta}</p>
          <div className="min-w-0">
            <h3 className="type-h3">
              <Link href={`/cases/${item.slug}`} className="link">
                {item.title}
              </Link>
            </h3>
            <p className="mt-1">{item.description}</p>
            {item.facts ? <p className="nums mt-1 text-sm text-muted">{item.facts}</p> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
