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
    <header>
      <Container className="flex items-baseline justify-between gap-4 pb-2 pt-6 md:pt-8">
        <Link href="/" className="text-base font-bold text-ink no-underline">
          {profile.name}
        </Link>
        <nav aria-label="주요 메뉴">
          <ul className="flex items-baseline gap-4 text-sm md:gap-5">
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
