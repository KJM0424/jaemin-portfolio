import { Container } from "./Container";

type Props = {
  id: string;
  title: string;
  children: React.ReactNode;
};

/** 첫 화면의 구역. 위쪽 얇은 가로선과 상하 여백으로만 나눈다. id는 머리말 링크의 앵커와 같다. */
export function Section({ id, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <Container>
        <div className="band">
          <h2 id={`${id}-title`} className="type-h2">
            {title}
          </h2>
          <div className="mt-6">{children}</div>
        </div>
      </Container>
    </section>
  );
}
