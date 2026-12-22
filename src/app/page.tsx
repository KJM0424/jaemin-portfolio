import { Container } from "@/components/Container";
import { ProjectList } from "@/components/ProjectList";
import { Section } from "@/components/Section";
import { githubLabel, profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      {/* 상단 소개: 이름, 직군, 소개 2문단, 연락 링크 2개 */}
      <section aria-labelledby="hero-title">
        <Container className="pb-12 pt-12 md:pb-16 md:pt-16">
          <h1 id="hero-title" className="type-h1">
            {profile.name}
          </h1>
          <p className="mt-1 text-muted">{profile.role}</p>
          <div className="mt-6 flex flex-col gap-4">
            {profile.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
            <a href={`mailto:${profile.email}`} className="link">
              {profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link">
              {githubLabel}
            </a>
          </p>
        </Container>
      </section>

      <Section id="projects" title="프로젝트">
        <ProjectList items={projects} />
      </Section>

      <Section id="strengths" title="대표 역량">
        <dl>
          {profile.strengths.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-1 gap-y-1 border-t border-border py-5 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[10rem_minmax(0,1fr)] md:items-baseline md:gap-x-6"
            >
              <dt className="font-semibold">{item.title}</dt>
              <dd className="nums">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="about" title="소개">
        <dl>
          {profile.about.map((item) => (
            <div
              key={item.label}
              className="grid grid-cols-1 gap-y-1 border-t border-border py-5 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[10rem_minmax(0,1fr)] md:items-baseline md:gap-x-6"
            >
              <dt className="font-semibold">{item.label}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="contact" title="연락">
        <dl className="grid grid-cols-[4.5rem_minmax(0,1fr)] md:grid-cols-[10rem_minmax(0,1fr)] gap-x-6 gap-y-2">
          <dt className="text-muted">이메일</dt>
          <dd className="min-w-0">
            <a href={`mailto:${profile.email}`} className="link break-all">
              {profile.email}
            </a>
          </dd>
          <dt className="text-muted">GitHub</dt>
          <dd className="min-w-0">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link break-all">
              {githubLabel}
            </a>
          </dd>
        </dl>
      </Section>
    </>
  );
}
