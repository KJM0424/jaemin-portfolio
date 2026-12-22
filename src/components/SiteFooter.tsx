import { profile } from "@/data/profile";

import { Container } from "./Container";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-2 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {profile.name} · {profile.role}
        </p>
        <div className="flex gap-6">
          <a href={`mailto:${profile.email}`} className="no-underline hover:text-ink">
            이메일
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="no-underline hover:text-ink">
            GitHub
          </a>
        </div>
      </Container>
    </footer>
  );
}
