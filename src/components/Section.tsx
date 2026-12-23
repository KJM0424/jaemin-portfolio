import { Container } from "./Container";

type Props = {
  id: string;
  title: string;
  /** 제목 아래 설명 문단(선택) */
  lead?: string;
  className?: string;
  children: React.ReactNode;
};

/** 첫 화면의 구역. 위아래 여백(96px, 모바일 64px)으로만 나눈다. id는 머리말 링크의 앵커와 같다. */
export function Section({ id, title, lead, className = "", children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`section ${className}`}>
      <Container>
        <h2 id={`${id}-title`} className="type-h2">
          {title}
        </h2>
        {lead ? <p className="type-lead text-measure mt-3">{lead}</p> : null}
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}
