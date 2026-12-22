type Props = {
  children: React.ReactNode;
  className?: string;
};

/** 페이지 공통 가로 폭과 좌우 여백. */
export function Container({ children, className = "" }: Props) {
  return (
    <div className={`mx-auto w-full max-w-[var(--content-max)] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}
