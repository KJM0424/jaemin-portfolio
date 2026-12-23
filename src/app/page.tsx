import Link from "next/link";

import { Container } from "@/components/Container";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { Tags } from "@/components/Tags";
import { earlierProjects } from "@/data/earlier-projects";
import { profile, toolGroups, workStyle } from "@/data/profile";
import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      {/* 소개: 이미지 없이 글 한 단 */}
      <section aria-labelledby="hero-title">
        <Container className="pb-10 pt-10 md:pb-12 md:pt-12">
          <div className="max-w-[760px]">
            <h1 id="hero-title" className="flex flex-wrap items-baseline gap-x-3">
              <span className="text-lg font-bold">{profile.name}</span>
              <span className="text-muted">{profile.role}</span>
            </h1>
            <p className="type-display mt-4">{profile.tagline}</p>
            <p className="type-lead text-measure mt-5">{profile.intro[0]}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#projects" className="btn btn-primary">
                프로젝트 보기
              </a>
              <a href={`mailto:${profile.email}`} className="link">
                이메일
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link">
                GitHub
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 대표 역량: 1440x900 첫 화면에서 제목 3개까지 보이도록 소개 바로 아래에 둔다 */}
      <section id="strengths" aria-labelledby="strengths-title">
        <Container>
          <div className="border-t border-border pt-8 md:pt-10">
            <h2 id="strengths-title" className="type-h2">
              대표 역량
            </h2>
            <div className="mt-6 grid gap-8 md:grid-cols-3 md:gap-10">
              {profile.strengths.map((item) => (
                <div key={item.title} className="min-w-0">
                  <h3 className="type-h3">{item.title}</h3>
                  <p className="nums mt-2">{item.detail}</p>
                  <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {item.evidence.map((link) => (
                      <Link key={link.href} href={link.href} className="link">
                        {link.label}
                      </Link>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Section id="projects" title="프로젝트" lead={profile.intro[1]} className="pb-12 pt-12 md:pb-16 md:pt-16">
        <h3 className="type-h3">
          캠프 프로젝트
        </h3>
        <div className="mt-4 grid gap-4 md:gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div id="earlier" className="mt-10">
          <h3 className="type-h3">이전 프로젝트</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2 md:gap-5">
            {earlierProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </Section>

      <Section id="about" title="소개" className="pb-12 pt-0 md:pb-16 md:pt-0">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
          <p className="type-lead min-w-0">{workStyle}</p>
          <div className="min-w-0">
            <h3 className="type-h3">쓰는 도구</h3>
            <dl className="mt-4 space-y-4">
              {toolGroups.map((group) => (
                <div key={group.label} className="grid gap-2 md:grid-cols-[5rem_minmax(0,1fr)] md:items-baseline">
                  <dt className="text-sm font-semibold">{group.label}</dt>
                  <dd>
                    <Tags items={group.items} label={`${group.label} 도구`} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <section id="contact" aria-labelledby="contact-title" className="pb-10 md:pb-12">
        <Container>
          <div className="inverse rounded-[12px] px-6 py-8 md:px-12 md:py-10">
            <h2 id="contact-title" className="type-h2">
              연락
            </h2>
            <p className="type-lead mt-3">프로젝트나 채용 관련 연락은 이메일로 받습니다.</p>
            <ul className="type-lead mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-10">
              <li className="min-w-0">
                <a href={`mailto:${profile.email}`} className="break-all">
                  {profile.email}
                </a>
              </li>
              <li className="min-w-0">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="break-all">
                  {profile.github.replace(/^https:\/\//, "")}
                </a>
              </li>
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
