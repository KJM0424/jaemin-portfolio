import { Container } from "@/components/Container";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { isPlaceholder, profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      {/* 첫 화면: 누구인지 + 한 줄 소개 */}
      <section aria-labelledby="hero-title">
        <Container className="py-16 md:py-24">
          <p className="type-h4">
            {profile.name}
            <span className="ml-2 text-sm font-medium text-accent">{profile.role}</span>
          </p>
          <h1 id="hero-title" className="type-h1 mt-4 max-w-3xl">
            {profile.tagline}
          </h1>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            <a href="#projects" className="text-accent underline underline-offset-4">
              프로젝트 보기
            </a>
            <a href={`mailto:${profile.email}`} className="text-accent underline underline-offset-4">
              {profile.email}
            </a>
          </div>
        </Container>
      </section>

      <Section id="strengths" title="대표 역량">
        <ol className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-3">
          {profile.strengths.map((item, index) => (
            <li key={item.title} className="card bg-surface p-5 md:p-6">
              <p className="font-mono text-sm text-accent">0{index + 1}</p>
              <h3 className="type-h3 mt-2">{item.title}</h3>
              <p className="metric mt-3">{item.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="projects" title="프로젝트">
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="about" title="소개">
        <p className="metric max-w-[var(--prose-max)]">{profile.about.intro}</p>

        <h3 className="type-h3 mt-12">쓰는 도구</h3>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {profile.about.tools.map((group) => (
            <div key={group.label} className="card p-5 md:p-6">
              <h4 className="type-h4">{group.label}</h4>
              <ul className="mt-4 flex flex-col gap-4">
                {group.items.map((item) => (
                  <li key={item.tools}>
                    <p className="font-medium">{item.tools}</p>
                    <p className="text-sm text-muted">{item.evidence}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="type-h3 mt-12">AI를 쓰는 방식</h3>
        <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {profile.about.aiUsage.map((item, index) => (
            <li key={item.step} className="card p-5 md:p-6">
              <p className="type-h4">
                <span className="mr-2 font-mono text-accent">{index + 1}.</span>
                {item.step}
              </p>
              <p className="mt-2">{item.action}</p>
              <p className="mt-3 text-sm text-muted">근거: {item.evidence}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="contact" title="연락">
        <dl className="grid max-w-xl grid-cols-[5rem_minmax(0,1fr)] gap-x-4 gap-y-3">
          <dt className="text-muted">이메일</dt>
          <dd className="min-w-0">
            {isPlaceholder(profile.email) ? (
              <span>{profile.email}</span>
            ) : (
              <a href={`mailto:${profile.email}`} className="break-all text-accent underline underline-offset-4">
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
