type Props = {
  children: React.ReactNode;
  className?: string;
};

/** 모든 페이지가 쓰는 단 하나의 본문 단(글자 폭 760px, globals.css `.page`). */
export function Container({ children, className = "" }: Props) {
  return <div className={`page ${className}`}>{children}</div>;
}
