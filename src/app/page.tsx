import { Container } from "@/components/Container";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { isPlaceholder, profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function HomePage() {
  const aboutItems = [
    { title: "짧은 글", body: profile.about.intro },
    { title: "쓰는 도구", body: profile.about.tools },
    { title: "AI를 어떻게 쓰는지", body: profile.about.aiUsage },
  ];

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="border-b border-border">
        <Container className="py-20 sm:py-28">
          <p className="text-sm font-medium text-accent">{profile.role}</p>
          <h1 id="hero-title" className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted sm:text-xl">{profile.tagline}</p>

          <h2 className="mt-12 text-sm font-medium text-muted">대표 역량</h2>
          <ul className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
            {profile.strengths.map((item, index) => (
              <li key={index} className="rounded-lg border border-border bg-surface px-4 py-3">
                <span className="mr-2 font-mono text-sm text-accent">0{index + 1}</span>
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Section id="projects" title="프로젝트">
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="about" title="소개">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {aboutItems.map((item) => (
            <div key={item.title}>
              <h3 className="text-base font-bold">{item.title}</h3>
              <p className="mt-2 text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="contact" title="연락">
        <dl className="grid max-w-xl grid-cols-[5rem_1fr] gap-x-4 gap-y-3">
          <dt className="text-muted">이메일</dt>
          <dd>
            {isPlaceholder(profile.email) ? (
              <span>{profile.email}</span>
            ) : (
              <a href={`mailto:${profile.email}`} className="text-accent underline underline-offset-4">
                {profile.email}
              </a>
            )}
          </dd>
          <dt className="text-muted">GitHub</dt>
          <dd className="min-w-0">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all text-accent underline underline-offset-4"
            >
              {profile.github.replace(/^https:\/\//, "")}
            </a>
          </dd>
        </dl>
      </Section>
    </>
  );
}
