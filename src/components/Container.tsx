type Props = {
  children: React.ReactNode;
  className?: string;
};

/** 모든 페이지가 쓰는 페이지 폭(최대 1120px, globals.css `.page`). */
export function Container({ children, className = "" }: Props) {
  return <div className={`page ${className}`}>{children}</div>;
}
