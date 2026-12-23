import Link from "next/link";

import { profile } from "@/data/profile";

import { Container } from "./Container";

const NAV = [
  { href: "/#projects", label: "프로젝트" },
  { href: "/#about", label: "소개" },
  { href: "/#contact", label: "연락" },
];

/** 위에 붙어 따라오는 머리말. 390px에서도 한 줄에 들어간다. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg">
      <Container className="flex h-[var(--header-h)] items-center justify-between gap-4">
        <Link href="/" className="font-bold text-ink no-underline">
          {profile.name}
        </Link>
        <nav aria-label="주요 메뉴">
          <ul className="flex items-center gap-4 text-sm md:gap-6">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="quiet-link">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="quiet-link">
                GitHub
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}
