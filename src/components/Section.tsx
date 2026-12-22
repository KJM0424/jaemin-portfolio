import { Container } from "./Container";

type Props = {
  id: string;
  title: string;
  children: React.ReactNode;
};

/** 첫 화면의 구획(대표 역량·프로젝트·소개·연락). id는 내비게이션 앵커와 같다. */
export function Section({ id, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-border py-16 md:py-24">
      <Container>
        <h2 id={`${id}-title`} className="type-h2 mb-6 md:mb-8">
          {title}
        </h2>
        {children}
      </Container>
    </section>
  );
}
