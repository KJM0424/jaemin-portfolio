import { profile } from "@/data/profile";

import { Container } from "./Container";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <Container className="flex flex-col gap-2 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{profile.name} · {profile.role}</p>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="no-underline hover:text-ink"
        >
          GitHub
        </a>
      </Container>
    </footer>
  );
}
