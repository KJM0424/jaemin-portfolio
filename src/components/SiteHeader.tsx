import Link from "next/link";

import { profile } from "@/data/profile";

import { Container } from "./Container";

const NAV = [
  { href: "/#projects", label: "프로젝트" },
  { href: "/#about", label: "소개" },
  { href: "/#contact", label: "연락" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-bold tracking-tight no-underline">
          {profile.name}
        </Link>
        <nav aria-label="주요 메뉴">
          <ul className="flex items-center gap-4 text-sm sm:gap-6">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted no-underline hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
