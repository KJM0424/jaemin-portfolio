import Image from "next/image";

import type { Screen } from "@/data/screens";

type Props = {
  shots: Screen[];
  /** 첫 화면 이미지만 true */
  priority?: boolean;
  /** 화면 한 장의 표시 폭(px). next/image sizes 계산에 쓴다. */
  shotWidth?: number;
  className?: string;
};

/**
 * 실제 화면 캡처를 --tint 면 위에 나란히 놓는 틀.
 * 휴대폰 목업(노치, 버튼) 없이 1px 테두리와 12px 모서리만 쓴다.
 */
export function ScreenFrame({ shots, priority = false, shotWidth = 200, className = "" }: Props) {
  if (shots.length === 0) return null;
  return (
    <div className={`screen-frame flex items-start justify-center gap-3 p-4 md:gap-4 md:p-6 ${className}`}>
      {shots.map((shot) => (
        <div key={shot.src} className="min-w-0 flex-1" style={{ maxWidth: shotWidth }}>
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            priority={priority}
            sizes={`(min-width: 768px) ${shotWidth}px, ${Math.round(100 / shots.length)}vw`}
            className="screen-shot"
          />
        </div>
      ))}
    </div>
  );
}
