import { Container } from "./Container";

type Props = {
  id: string;
  title: string;
  children: React.ReactNode;
};

/** 첫 화면의 구획(프로젝트·소개·연락). id는 내비게이션 앵커와 같다. */
export function Section({ id, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-16 sm:py-20">
      <Container>
        <h2 id={`${id}-title`} className="mb-8 text-2xl font-bold tracking-tight">
          {title}
        </h2>
        {children}
      </Container>
    </section>
  );
}
