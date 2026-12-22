import { profile } from "@/data/profile";

import { Container } from "./Container";

export function SiteFooter() {
  return (
    <footer>
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-border py-8 text-sm text-muted">
          <p>{profile.name}</p>
          <div className="flex gap-5">
            <a href={`mailto:${profile.email}`} className="quiet-link">
              이메일
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="quiet-link">
              GitHub
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
