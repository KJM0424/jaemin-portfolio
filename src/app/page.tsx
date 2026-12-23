import Link from "next/link";

import { Container } from "@/components/Container";
import { EarlierProjectCard } from "@/components/EarlierProjectCard";
import { ProjectCard } from "@/components/ProjectCard";
import { ScreenFrame } from "@/components/ScreenFrame";
import { Section } from "@/components/Section";
import { Tags } from "@/components/Tags";
import { earlierProjects } from "@/data/earlier-projects";
import { profile, toolGroups, workStyle } from "@/data/profile";
import { projects } from "@/data/projects";
import { screens } from "@/data/screens";
import { getAllCases } from "@/lib/cases";

const HERO_SHOTS = [screens.v2Upload, screens.v2Expenses, screens.v2Settle];

export default async function HomePage() {
  const cases = await getAllCases();
  const caseBySlug = new Map(cases.map((item) => [item.slug, item]));

  return (
    <>
      {/* 소개: 데스크톱은 왼쪽 글, 오른쪽 실제 배포 화면. 모바일은 글 아래 화면 */}
      <section aria-labelledby="hero-title">
        <Container className="pb-12 pt-10 md:pb-14 md:pt-12">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
            <div className="min-w-0">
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
            <figure className="min-w-0">
              <ScreenFrame shots={HERO_SHOTS} priority shotWidth={184} />
              <figcaption className="mt-3 text-sm text-muted">Travill 2차 배포 화면</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* 대표 역량: 첫 화면(1440x900)에서 제목 3개까지 보이도록 소개 바로 아래에 둔다 */}
      <section id="strengths" aria-labelledby="strengths-title" className="pb-16 md:pb-24">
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

      <Section id="projects" title="프로젝트" lead={profile.intro[1]} className="bg-surface">
        <div className="flex flex-col gap-6 md:gap-8">
          {projects.map((project, index) => {
            const meta = caseBySlug.get(project.slug);
            return (
              <ProjectCard
                key={project.slug}
                project={project}
                fallbackTags={meta?.stack ?? []}
                fallbackLinks={meta?.links ?? []}
                imageFirst={index % 2 === 1}
              />
            );
          })}
        </div>
      </Section>

      <Section
        id="earlier"
        title="이전 프로젝트"
        lead="캠프 이전에 팀으로 만든 프로젝트입니다. 제가 맡은 범위와 팀원이 한 일을 나눠 적었습니다."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {earlierProjects.map((project) => (
            <EarlierProjectCard key={project.name} project={project} />
          ))}
        </div>
      </Section>

      <Section id="about" title="소개" className="pt-0 md:pt-0">
        <h3 className="type-h3">일하는 방식</h3>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {profile.workSteps.map((step, index) => (
            <li key={step.title} className="min-w-0 border-t border-border pt-4">
              <p className="nums text-sm text-muted">{index + 1}</p>
              <p className="mt-1 font-semibold">{step.title}</p>
              <p className="mt-1">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="type-lead text-measure mt-10">{workStyle}</p>

        <h3 className="type-h3 mt-14">쓰는 도구</h3>
        <dl className="mt-5 space-y-5">
          {toolGroups.map((group) => (
            <div key={group.label} className="grid gap-2 md:grid-cols-[6rem_minmax(0,1fr)] md:items-baseline">
              <dt className="text-sm font-semibold">{group.label}</dt>
              <dd>
                <Tags items={group.items} label={`${group.label} 도구`} />
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <section id="contact" aria-labelledby="contact-title" className="pb-16 md:pb-24">
        <Container>
          <div className="inverse rounded-[12px] px-6 py-12 md:px-12 md:py-16">
            <h2 id="contact-title" className="type-h2">
              연락
            </h2>
            <p className="type-lead mt-3">프로젝트나 채용 관련 연락은 이메일로 받습니다.</p>
            <ul className="type-lead mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-10">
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
