type Props = {
  items: string[];
  label?: string;
  className?: string;
};

/** 기술 이름 태그 묶음 */
export function Tags({ items, label = "쓴 기술", className = "" }: Props) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className={`flex flex-wrap gap-x-2 gap-y-1.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
    </ul>
  );
}
